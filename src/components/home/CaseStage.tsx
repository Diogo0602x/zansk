"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { CaseStudy } from "@/constants/cases";
import { CaseVideo } from "@/components/cases/CaseVideo";
import { ArrowIcon } from "@/components/ui/Actions";
import { loadMotionModules } from "@/lib/motion/engine";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/** Onde o palco para no celular, logo abaixo do cabeçalho. */
const STAGE_TOP = 84;

interface CaseStageProps {
  readonly items: readonly CaseStudy[];
}

/** Palco do hero: tela principal em vidro, tela inicial na frente e miniaturas para trocar. */
export function CaseStage({ items }: CaseStageProps) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const active = items[index];
  // Só a maquete tem camadas sobrepostas; as capturas aparecem inteiras, lado a lado.
  const layered = Boolean(active.main.video);

  // Profundidade na rolagem: a tela da frente sobe mais rápido que a de trás.
  useEffect(() => {
    if (reducedMotion || !layered) return;
    const scene = sceneRef.current;
    if (!scene) return;
    let revert = () => {};
    let cancelled = false;

    void loadMotionModules()
      .then(({ gsap }) => {
        if (cancelled) return;
        const context = gsap.context(() => {
          const scrollTrigger = { trigger: scene, start: "top 70%", end: "bottom top", scrub: 0.6 };
          gsap.to(".stage-front", { y: -48, ease: "none", scrollTrigger });
          gsap.to(".stage-info", { y: -22, ease: "none", scrollTrigger });
        }, scene);
        revert = () => context.revert();
      })
      .catch(() => {
        // Sem a biblioteca de movimento, o palco fica parado e completo.
      });

    return () => {
      cancelled = true;
      revert();
    };
  }, [reducedMotion, layered, index]);

  /** Troca o case e, no celular, leva o palco inteiro para a tela. */
  const select = (next: number) => {
    setIndex(next);
    const stage = stageRef.current;
    if (!stage || !window.matchMedia("(max-width: 767px)").matches) return;
    const { top } = stage.getBoundingClientRect();
    if (Math.abs(top - STAGE_TOP) < 8) return;
    window.scrollTo({
      top: window.scrollY + top - STAGE_TOP,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  // Deslizar o dedo sobre o palco também troca de case.
  const onPointerDown = (event: PointerEvent) => {
    swipe.current =
      event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(event.clientY - start.y) * 1.4) return;
    select((index + (dx < 0 ? 1 : items.length - 1)) % items.length);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = items.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={stageRef} className="stage shell">
      <div
        ref={sceneRef}
        key={active.slug}
        id="palco-painel"
        role="tabpanel"
        aria-labelledby={`palco-${active.slug}`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current = null)}
        className={cn("stage-panel", !layered && "stage-flat")}
      >
        <div className="stage-scene">
          {active.main.video ? (
            <CaseVideo
              screen={active.main}
              title={`${active.main.label} · ${active.name}`}
              className="stage-main"
            />
          ) : (
            <figure className="stage-main glass frame">
              <figcaption className="flex min-h-11 items-center pb-1.5 pl-2 text-[0.8rem] font-semibold">
                {active.main.label} · {active.name}
              </figcaption>
              <div className="frame-screen">
                <Image
                  src={active.main.src}
                  alt={active.main.alt}
                  fill
                  quality={85}
                  sizes="(min-width: 1100px) 720px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </figure>
          )}

          <figure className="stage-front glass frame">
            <figcaption className="hidden px-2 pb-2 pt-1 text-[0.8rem] font-semibold md:block">
              {active.home.label}
            </figcaption>
            <div className="frame-screen">
              <picture>
                <source media="(min-width: 768px)" srcSet={active.home.src} />
                <img
                  src={active.mobile.src}
                  alt={active.home.alt}
                  width={active.mobile.width}
                  height={active.mobile.height}
                  className="absolute inset-0 size-full object-cover object-top"
                />
              </picture>
            </div>
          </figure>
        </div>

        <div className="stage-info glass p-5">
          <h2 className="text-lg font-semibold leading-tight tracking-tight md:text-xl">
            {active.spotlight.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{active.spotlight.text}</p>
          <Link href={`/cases/${active.slug}`} className="btn btn-primary mt-4 min-h-11 text-sm">
            Ver o case
            <ArrowIcon />
          </Link>
        </div>
      </div>

      <div className="stage-dock glass" role="tablist" aria-label="Escolher case em destaque">
        {items.map((item, position) => {
          const selected = position === index;
          return (
            <button
              key={item.slug}
              ref={(element) => {
                tabs.current[position] = element;
              }}
              type="button"
              role="tab"
              id={`palco-${item.slug}`}
              aria-selected={selected}
              aria-controls="palco-painel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(position)}
              onKeyDown={onKeyDown}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl p-1 text-[0.68rem] font-semibold leading-tight transition-colors md:flex-initial md:flex-row md:gap-2.5 md:pr-4 md:text-[0.82rem]",
                selected ? "bg-ink text-white" : "hover:bg-white/80"
              )}
            >
              <Image
                src={item.home.src}
                alt=""
                width={116}
                height={73}
                sizes="116px"
                className="h-7 w-full rounded-xl object-cover md:h-10 md:w-16"
              />
              <span className="text-center md:whitespace-nowrap">{item.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
