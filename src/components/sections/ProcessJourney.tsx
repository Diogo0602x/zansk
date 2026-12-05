"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  FaChartLine,
  FaCode,
  FaMagnifyingGlass,
  FaPenRuler,
  FaRocket,
  FaRoute,
  FaVialCircleCheck,
} from "react-icons/fa6";
import { processPhases, processSteps } from "@/constants/content";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./journey.module.css";

// Mesma ordem de `processSteps`.
const icons = [
  FaMagnifyingGlass,
  FaRoute,
  FaPenRuler,
  FaCode,
  FaVialCircleCheck,
  FaRocket,
  FaChartLine,
];

/** Altura do cabeçalho fixo, onde a cena presa se apoia. */
const TOP = 88;
const PIN_QUERY = "(min-width: 1024px) and (min-height: 640px)";

function useCanPin() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(PIN_QUERY);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(PIN_QUERY).matches,
    () => false
  );
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * As sete etapas em três fases. No computador a trilha anda na horizontal enquanto
 * a página rola; no celular vira uma linha do tempo que se preenche.
 */
export function ProcessJourney({ heading }: { readonly heading: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const canPin = useCanPin();
  const pinned = canPin && !reducedMotion;
  const [current, setCurrent] = useState(0);
  const last = processSteps.length - 1;

  useEffect(() => {
    const wrap = wrapRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!wrap || !sticky || !track || reducedMotion) return;
    let frame = 0;
    let distance = 0;

    const update = () => {
      frame = 0;
      let progress: number;
      if (pinned) {
        progress = distance ? clamp((TOP - wrap.getBoundingClientRect().top) / distance) : 0;
        track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
      } else {
        const box = track.getBoundingClientRect();
        progress = clamp((window.innerHeight * 0.65 - box.top) / box.height);
      }
      wrap.style.setProperty("--progress", String(progress));
      setCurrent(Math.round(progress * last));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const measure = () => {
      if (pinned) {
        distance = Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth ?? 0));
        wrap.style.height = `${sticky.offsetHeight + distance}px`;
      }
      schedule();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(sticky);
    observer.observe(track);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      wrap.style.height = "";
      track.style.transform = "";
    };
  }, [pinned, reducedMotion, last]);

  const goToPhase = (phase: number) => {
    const wrap = wrapRef.current;
    const sticky = stickyRef.current;
    if (!wrap || !sticky) return;
    const first = processSteps.findIndex((step) => step.phase === phase);
    const distance = wrap.offsetHeight - sticky.offsetHeight;
    const top = wrap.getBoundingClientRect().top + window.scrollY - TOP;
    window.scrollTo({ top: top + distance * (first / last) + 1, behavior: "smooth" });
  };

  const currentPhase = processSteps[current].phase;

  return (
    <div ref={wrapRef} className={cn(styles.journey, pinned && styles.pinned)}>
      <div ref={stickyRef} className={styles.sticky}>
        <div className="shell">
          {heading}
          {pinned ? (
            <div role="group" aria-label="Ir para uma fase" className={styles.phases}>
              {processPhases.map((phase, index) => (
                <button
                  key={phase}
                  type="button"
                  aria-current={currentPhase === index ? "step" : undefined}
                  onClick={() => goToPhase(index)}
                >
                  <span>{index + 1}</span>
                  {phase}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className={cn("shell", styles.viewport)}>
          <ol ref={trackRef} className={styles.track}>
            {processSteps.map((step, index) => {
              const Icon = icons[index];
              return (
                <li
                  key={step.title}
                  className={cn(
                    styles.card,
                    !reducedMotion && index <= current && styles.reached,
                    !reducedMotion && index === current && styles.current
                  )}
                >
                  <span aria-hidden="true" className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.icon}>
                    <Icon aria-hidden="true" />
                  </span>
                  <p className={styles.phase}>{processPhases[step.phase]}</p>
                  <h3>{step.title}</h3>
                  <p className={styles.text}>{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>

        {pinned ? (
          <div aria-hidden="true" className="shell">
            <div className={styles.bar}>
              <span />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
