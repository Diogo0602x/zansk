"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  FaArrowsRotate,
  FaCompassDrafting,
  FaCubes,
  FaPalette,
  FaUserPlus,
  FaWindowMaximize,
} from "react-icons/fa6";
import { WhatsAppLink } from "@/components/ui/Actions";
import { services } from "@/constants/content";
import { cn } from "@/lib/utils";
import { serviceScenes } from "./ServiceScenes";
import styles from "./services.module.css";

const icons = {
  sites: FaWindowMaximize,
  redesign: FaArrowsRotate,
  rebranding: FaPalette,
  sistemas: FaCubes,
  terceirizado: FaUserPlus,
  consultoria: FaCompassDrafting,
} as const;

/** Escolha um serviço e experimente a ideia dele no palco ao lado. */
export function ServiceExplorer() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = services[index];
  const Scene = serviceScenes[active.slug];

  const onKeyDown = (event: KeyboardEvent) => {
    const last = services.length - 1;
    const forward = index === last ? 0 : index + 1;
    const back = index === 0 ? last : index - 1;
    const next = {
      ArrowRight: forward,
      ArrowDown: forward,
      ArrowLeft: back,
      ArrowUp: back,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  // Inclinação em 3D seguindo o mouse; no toque fica parado.
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    element.style.setProperty("--ry", `${x * 12}deg`);
    element.style.setProperty("--rx", `${y * -10}deg`);
    element.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    element.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };

  const settle = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--ry", "0deg");
    event.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <div className={styles.explorer}>
      <div role="tablist" aria-label="Serviços" className={styles.list}>
        {services.map((service, position) => {
          const Icon = icons[service.slug];
          const selected = position === index;
          return (
            <button
              key={service.slug}
              ref={(element) => {
                tabs.current[position] = element;
              }}
              type="button"
              role="tab"
              id={`servico-${service.slug}`}
              aria-selected={selected}
              aria-controls="servico-painel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(position)}
              onKeyDown={onKeyDown}
              className={cn(styles.tab, selected && styles.selected)}
            >
              <span className={styles.icon}>
                <Icon aria-hidden="true" />
              </span>
              <span>{service.title}</span>
            </button>
          );
        })}
      </div>

      <div
        id="servico-painel"
        role="tabpanel"
        aria-labelledby={`servico-${active.slug}`}
        className={styles.panel}
      >
        <div
          key={active.slug}
          className={styles.scene}
          onPointerMove={tilt}
          onPointerLeave={settle}
        >
          <Scene />
        </div>
        <div className={styles.info}>
          <h3 className="text-2xl font-semibold tracking-tight">{active.title}</h3>
          <p className="mt-2 max-w-xl leading-relaxed text-white/80">{active.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {active.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border border-white/25 px-3 py-1.5 text-sm text-white/90"
              >
                {highlight}
              </li>
            ))}
          </ul>
          <WhatsAppLink
            message={`Olá! Vim pelo site da Zansk Tech e quero conversar sobre: ${active.title}.`}
            className="btn mt-5 w-full border-white bg-white text-ink sm:w-auto"
          >
            Conversar sobre isso
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
