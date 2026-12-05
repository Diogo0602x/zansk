"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaPause,
  FaPlay,
} from "react-icons/fa6";
import { ArrowIcon } from "@/components/ui/Actions";
import type { CaseStudy } from "@/constants/cases";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./stack.module.css";

const NARROW = "(max-width: 639px)";

/** Telas muito baixas não comportam a cena presa: ficam com a lista. */
const FITS_QUERY = "(min-height: 600px)";

function useFits() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(FITS_QUERY);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(FITS_QUERY).matches,
    () => false
  );
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
/** Cada tela descansa um pouco antes de dar lugar à próxima. */
const settle = (value: number) => {
  const base = Math.floor(value);
  const t = clamp((value - base - 0.18) / 0.64, 0, 1);
  return base + t * t * (3 - 2 * t);
};

interface Placement {
  readonly project: number;
  readonly start: number;
  readonly end: number;
}

/** Posição de uma camada da pilha para o ponto atual da rolagem. */
function place(element: HTMLElement, index: number, at: Placement, position: number) {
  const away = position < at.start ? at.start - position : Math.max(0, position - at.end);
  const presence = 1 - Math.min(1, away);
  const depth = index - clamp(position, at.start, at.end);

  if (presence <= 0.01 || depth > 3 || depth < -1.4) {
    element.style.visibility = "hidden";
    return;
  }

  let x: number;
  let y: number;
  let z: number;
  let turn: number;
  let opacity: number;
  let blur: number;
  let roll = 0;

  if (depth >= 0) {
    x = depth * 13;
    y = depth * -8;
    z = depth * -170;
    turn = -3 - Math.min(depth, 1) * 19;
    opacity = depth > 2 ? 3 - depth : 1 - depth * 0.08;
    blur = Math.max(0, depth - 0.2) * 0.9;
  } else {
    const gone = -depth;
    x = gone * -70;
    y = gone * 4;
    z = gone * -240;
    turn = gone * 28;
    opacity = gone <= 1 ? 1 - gone * 0.65 : Math.max(0, 0.35 - (gone - 1));
    blur = gone * 3;
  }

  // Projeto que já passou sai pelo canto de cima; o próximo sobe de baixo, sem se misturar.
  let fade = 1;
  if (position > at.end) {
    x -= (1 - presence) * 110;
    y -= (1 - presence) * 80;
    roll = (1 - presence) * -14;
    fade = clamp(presence * 2 - 0.35, 0, 1);
  } else if (position < at.start) {
    y += (1 - presence) * 135;
    roll = (1 - presence) * 7;
    fade = clamp(presence * 3, 0, 1);
  }

  element.style.visibility = "visible";
  element.style.opacity = String(clamp(opacity * fade, 0, 1));
  element.style.zIndex = String(100 - Math.round(Math.abs(depth) * 10));
  element.style.filter = blur > 0.15 ? `blur(${blur.toFixed(1)}px)` : "none";
  element.style.transform = `translate(-50%, -50%) translate3d(${x}%, ${y}%, ${z}px) rotateY(${turn}deg) rotateZ(${roll}deg)`;
}

interface ProjectStackProps {
  readonly items: readonly CaseStudy[];
  readonly heading: ReactNode;
  /** Lista simples: servidor, movimento reduzido e telas baixas. */
  readonly fallback: ReactNode;
}

/**
 * Os três projetos como uma pilha de vidro presa à rolagem: cada tela vem para a
 * frente, o projeto inteiro passa, a pilha sai e a próxima chega.
 */
export function ProjectStack({ items, heading, fallback }: ProjectStackProps) {
  const reducedMotion = usePrefersReducedMotion();
  const fits = useFits();
  const enhanced = fits && !reducedMotion;

  const steps = items.flatMap((item, project) =>
    item.tour.map((step, order) => ({ step, item, project, order }))
  );
  const total = steps.length;
  const starts = items.map((_, project) => steps.findIndex((entry) => entry.project === project));

  const wrapRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLElement | null)[]>([]);
  const videos = useRef(new Map<number, HTMLVideoElement>());
  const metrics = useRef({ step: 1, hold: 0, top: 0 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const placements: readonly Placement[] = steps.map((entry) => ({
    project: entry.project,
    start: starts[entry.project],
    end: starts[entry.project] + entry.item.tour.length - 1,
  }));
  const placementsRef = useRef(placements);
  useEffect(() => {
    placementsRef.current = placements;
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const sticky = stickyRef.current;
    if (!enhanced || !wrap || !sticky) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { step, hold, top } = metrics.current;
      const raw = clamp((top - wrap.getBoundingClientRect().top - hold) / step, 0, total - 1);
      const position = settle(raw);
      layers.current.forEach((element, i) => {
        if (element) place(element, i, placementsRef.current[i], position);
      });
      wrap.style.setProperty("--progress", String(raw / (total - 1)));
      setIndex(Math.round(position));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const measure = () => {
      const step = Math.round(window.innerHeight * 0.48);
      const hold = Math.round(step * 0.4);
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      metrics.current = { step, hold, top };
      wrap.style.height = `${sticky.offsetHeight + step * (total - 1) + hold * 2}px`;
      schedule();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(sticky);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
      wrap.style.height = "";
    };
  }, [enhanced, total]);

  useEffect(() => {
    const sticky = stickyRef.current;
    if (!enhanced || !sticky) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(sticky);
    return () => observer.disconnect();
  }, [enhanced]);

  // A maquete só baixa e toca quando é a tela da frente e a pilha está visível.
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (i === index && inView && !paused) void video.play().catch(() => {});
      else video.pause();
    });
  }, [index, inView, paused, enhanced]);

  const goTo = useCallback(
    (target: number) => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const { step, hold, top } = metrics.current;
      const start = wrap.getBoundingClientRect().top + window.scrollY - top + hold;
      window.scrollTo({ top: start + clamp(target, 0, total - 1) * step, behavior: "smooth" });
    },
    [total]
  );

  if (!enhanced) {
    return (
      <>
        <div className="shell mb-10 md:text-center">{heading}</div>
        <div className="shell">{fallback}</div>
      </>
    );
  }

  const active = steps[index];
  const { item } = active;

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div ref={stickyRef} className={styles.sticky}>
        <div className={cn("shell", styles.top)}>
          {heading}
          <a href="#processo" className={styles.skip}>
            Pular projetos
            <FaArrowDown aria-hidden="true" />
          </a>
        </div>

        <div className={cn("shell", styles.body)}>
          <div className={styles.stage}>
            <div aria-hidden="true" className={styles.rings} />
            {steps.map(({ step, item: owner }, i) => {
              const near = Math.abs(i - index) <= 3;
              return (
                <figure
                  key={`${owner.slug}-${step.label}`}
                  ref={(element) => {
                    layers.current[i] = element;
                  }}
                  aria-hidden={i !== index}
                  className={cn(
                    styles.layer,
                    step.phone && styles.phone,
                    step.video && styles.model
                  )}
                >
                  {step.video ? (
                    <video
                      ref={(element) => {
                        if (element) videos.current.set(i, element);
                        else videos.current.delete(i);
                      }}
                      className={styles.media}
                      poster={step.src}
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-label={step.alt}
                    >
                      {step.small ? (
                        <source media={NARROW} src={step.small} type="video/mp4" />
                      ) : null}
                      <source src={step.video} type="video/mp4" />
                    </video>
                  ) : near ? (
                    <Image
                      src={step.src}
                      alt={step.alt}
                      width={step.width}
                      height={step.height}
                      quality={85}
                      sizes={step.phone ? "320px" : "(min-width: 1024px) 800px, 95vw"}
                      loading="eager"
                      className={styles.media}
                    />
                  ) : null}
                </figure>
              );
            })}
          </div>

          <div className={cn("glass", styles.caption)}>
            <p className={styles.kicker}>
              {String(active.project + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}{" "}
              · {item.client}
            </p>
            <h3 className={styles.name}>{item.name}</h3>
            <div key={index} className={styles.step}>
              <p className={styles.label}>
                {active.step.label}
                <span>
                  {active.order + 1} de {item.tour.length}
                </span>
              </p>
              <p className={styles.text}>{active.step.text}</p>
            </div>

            <div className={styles.arrows}>
              <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0}>
                <FaArrowLeft aria-hidden="true" />
                <span className="sr-only">Tela anterior</span>
              </button>
              <button type="button" onClick={() => goTo(index + 1)} disabled={index === total - 1}>
                <FaArrowRight aria-hidden="true" />
                <span className="sr-only">Próxima tela</span>
              </button>
              {active.step.video ? (
                <button type="button" onClick={() => setPaused(!paused)}>
                  {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
                  <span className="sr-only">{paused ? "Girar" : "Pausar"} a maquete</span>
                </button>
              ) : null}
            </div>

            <div className={styles.links}>
              <Link href={`/cases/${item.slug}`} className="btn btn-primary min-h-11 text-sm">
                Ver o case
                <span className="sr-only"> {item.name}</span>
                <ArrowIcon />
              </Link>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass min-h-11 text-sm"
              >
                Abrir o site
                <FaArrowUpRightFromSquare aria-hidden="true" className="size-[0.85em]" />
                <span className="sr-only"> de {item.name} (nova aba)</span>
              </a>
            </div>
            {item.newVersionOnline ? null : (
              <p className={styles.note}>
                Versão nova ainda não publicada no domínio.
              </p>
            )}
          </div>
        </div>

        <div className={cn("shell", styles.foot)}>
          <div role="group" aria-label="Ir para um projeto" className={cn("glass", styles.dock)}>
            {items.map((project, position) => (
              <button
                key={project.slug}
                type="button"
                aria-current={active.project === position ? "step" : undefined}
                aria-label={project.name}
                title={project.name}
                onClick={() => goTo(starts[position])}
              >
                <Image
                  src={project.logo}
                  alt=""
                  width={56}
                  height={56}
                  className={styles.logo}
                />
              </button>
            ))}
          </div>
          <div aria-hidden="true" className={styles.bar}>
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}
