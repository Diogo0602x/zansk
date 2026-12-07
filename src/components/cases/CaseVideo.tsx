"use client";

import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa6";
import type { Screen } from "@/constants/cases";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

const NARROW = "(max-width: 639px)";

interface CaseVideoProps {
  readonly screen: Screen;
  readonly title?: string;
  readonly className?: string;
}

/**
 * Vídeo sem som de um case, em moldura de vidro. Toca só quando está na tela,
 * pode ser pausada e fica parada para quem pede movimento reduzido.
 */
export function CaseVideo({ screen, title = screen.label, className }: CaseVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!pausedByUser.current) void video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  return (
    <figure data-video className={cn("glass frame mx-auto max-w-6xl", className)}>
      <figcaption className="flex min-h-11 items-center justify-between gap-3 pb-1.5 pl-2 text-[0.8rem] font-semibold">
        <span>{title}</span>
        <button
          type="button"
          onClick={toggle}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full px-3 text-silver-deep hover:bg-white/80"
        >
          {playing ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {playing ? "Pausar" : (screen.playLabel ?? "Girar")}
          <span className="sr-only"> o vídeo</span>
        </button>
      </figcaption>
      <div className="frame-screen aspect-[4/5] sm:aspect-[1920/844]">
        {/* Quadro parado por baixo do vídeo: cada largura baixa só o seu. */}
        <picture>
          {screen.portrait ? (
            <source media={NARROW} srcSet={screen.portrait.src} />
          ) : null}
          <img
            src={screen.src}
            alt=""
            width={screen.width}
            height={screen.height}
            className="absolute inset-0 size-full object-cover"
          />
        </picture>
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          muted
          loop
          playsInline
          preload="none"
          aria-label={screen.alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {screen.portrait ? (
            <source media={NARROW} src={screen.portrait.video} type="video/mp4" />
          ) : null}
          <source src={screen.video} type="video/mp4" />
        </video>
      </div>
    </figure>
  );
}
