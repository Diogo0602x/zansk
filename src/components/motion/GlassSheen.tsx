"use client";

import { useEffect } from "react";

/** Leva o brilho do vidro até o ponteiro. Só com mouse; no toque nada muda. */
export function GlassSheen() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let current: HTMLElement | null = null;
    let frame = 0;

    const clear = () => {
      current?.style.removeProperty("--mx");
      current?.style.removeProperty("--my");
      current = null;
    };
    const move = (event: PointerEvent) => {
      if (frame) return;
      const { target, clientX, clientY } = event;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const glass = target instanceof Element ? target.closest<HTMLElement>(".glass") : null;
        if (glass !== current) clear();
        if (!glass) return;
        const box = glass.getBoundingClientRect();
        glass.style.setProperty("--mx", `${clientX - box.left}px`);
        glass.style.setProperty("--my", `${clientY - box.top}px`);
        current = glass;
      });
    };

    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      clear();
    };
  }, []);

  return null;
}
