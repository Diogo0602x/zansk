"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * Entrada suave para blocos abaixo da dobra. O HTML chega visível: só é
 * escondido no cliente quando o bloco ainda não apareceu na tela.
 */
export function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.classList.add("reveal-pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Também revela o que já passou, para quem pula direto a uma âncora.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        element.classList.replace("reveal-pending", "reveal-done");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.classList.remove("reveal-pending", "reveal-done");
    };
  }, []);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
