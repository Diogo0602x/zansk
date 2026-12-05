"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { FaCheck, FaDesktop, FaMobileScreenButton, FaPlus } from "react-icons/fa6";
import { BrandMark } from "@/components/ui/BrandMark";
import { cn } from "@/lib/utils";
import styles from "./services.module.css";

/** Ilustrações interativas dos serviços. Só o antes e depois usa telas de um projeto real. */

const order = (i: number) => ({ "--i": i }) as CSSProperties;

interface ToggleProps {
  readonly options: readonly { readonly label: string; readonly icon?: ReactNode }[];
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly label: string;
}

function Toggle({ options, value, onChange, label }: ToggleProps) {
  return (
    <div role="group" aria-label={label} className={styles.toggle}>
      {options.map((option, i) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={value === i}
          onClick={() => onChange(i)}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
}

function SitesScene() {
  const [device, setDevice] = useState(0);
  return (
    <>
      <div className={styles.world}>
        <div aria-hidden="true" className={cn(styles.window, device === 1 && styles.phone)}>
          <div className={cn(styles.bar, styles.piece)} style={order(0)}>
            <i />
            <i />
            <i />
          </div>
          <div className={cn(styles.banner, styles.piece)} style={order(1)}>
            <b />
            <b />
            <span />
          </div>
          <div className={styles.cards}>
            {[2, 3, 4].map((i) => (
              <div key={i} className={styles.piece} style={order(i)}>
                <em />
                <b />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Toggle
        label="Ver a ilustração como"
        value={device}
        onChange={setDevice}
        options={[
          { label: "Computador", icon: <FaDesktop aria-hidden="true" /> },
          { label: "Celular", icon: <FaMobileScreenButton aria-hidden="true" /> },
        ]}
      />
    </>
  );
}

function RedesignScene() {
  const [split, setSplit] = useState(55);
  return (
    <>
      <div className={styles.world}>
        <div className={cn(styles.compare, styles.piece)} style={order(0)}>
          <Image
            src="/cases/villa-paraiso/home-desktop-2612.webp"
            alt="Nova versão do site Villa Paraíso"
            fill
            sizes="(min-width: 1024px) 720px, 100vw"
            className="object-cover object-left-top"
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <Image
              src="/cases/villa-paraiso/antes-home-2612.webp"
              alt="Versão anterior do site Villa Paraíso"
              fill
              sizes="(min-width: 1024px) 720px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
          <span aria-hidden="true" className={styles.divider} style={{ left: `${split}%` }}>
            ↔
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(event) => setSplit(Number(event.target.value))}
            aria-label="Comparar antes e depois"
            aria-valuetext={`${split}% da versão anterior`}
            className={styles.range}
          />
        </div>
      </div>
      <p className={styles.note}>Villa Paraíso: arraste para comparar o antes e o depois.</p>
    </>
  );
}

const palettes = [
  { name: "Violeta", color: "#8F73FF", radius: "1.75rem" },
  { name: "Coral", color: "#FF8A6B", radius: "50%" },
  { name: "Verde", color: "#3FD197", radius: "0.4rem" },
] as const;

function RebrandingScene() {
  const [index, setIndex] = useState(0);
  const palette = palettes[index];
  return (
    <>
      <div
        className={styles.world}
        style={{ "--brand": palette.color, "--radius": palette.radius } as CSSProperties}
      >
        <div aria-hidden="true" className={styles.brandboard}>
          <div className={cn(styles.mark, styles.piece)} style={order(0)}>
            <BrandMark className="size-1/2" />
          </div>
          <div className={cn(styles.type, styles.piece)} style={order(1)}>
            Aa
          </div>
          <div className={cn(styles.cardfront, styles.piece)} style={order(2)}>
            <span />
            Sua marca
          </div>
          <div className={cn(styles.swatches, styles.piece)} style={order(3)}>
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <Toggle
        label="Trocar a cor da ilustração"
        value={index}
        onChange={setIndex}
        options={palettes.map((item) => ({ label: item.name }))}
      />
    </>
  );
}

function SystemsScene() {
  const [count, setCount] = useState(3);
  return (
    <>
      <div className={styles.world}>
        <div aria-hidden="true" className={styles.modules}>
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className={cn(styles.module, styles.piece)} style={order(i % 3)}>
              <b />
              <span style={{ height: `${35 + ((i * 29) % 55)}%` }} />
              <span style={{ height: `${60 + ((i * 17) % 35)}%` }} />
              <span style={{ height: `${25 + ((i * 41) % 60)}%` }} />
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles.action}
        onClick={() => setCount((value) => (value === 6 ? 3 : value + 1))}
      >
        <FaPlus aria-hidden="true" />
        {count === 6 ? "Recomeçar" : "Adicionar um módulo"}
      </button>
    </>
  );
}

const seats = [
  [50, 12],
  [14, 38],
  [24, 84],
  [76, 84],
  [86, 38],
] as const;

function OutsourcingScene() {
  const [joined, setJoined] = useState(false);
  const visible = seats.slice(0, joined ? seats.length : seats.length - 1);
  return (
    <>
      <div className={styles.world}>
        <div aria-hidden="true" className={styles.orbit}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            {visible.map(([x, y], i) => (
              <line
                key={`${x}-${y}`}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                pathLength={100}
                style={order(i)}
              />
            ))}
          </svg>
          <div className={styles.core}>
            <BrandMark className="size-8" />
            Seu time
          </div>
          {visible.map(([x, y], i) => (
            <span
              key={`${x}-${y}`}
              className={cn(styles.node, i === seats.length - 1 && styles.newcomer)}
              style={{ left: `${x}%`, top: `${y}%`, ...order(i) }}
            >
              {"</>"}
            </span>
          ))}
        </div>
      </div>
      <button type="button" className={styles.action} onClick={() => setJoined(!joined)}>
        <FaPlus aria-hidden="true" className={cn(joined && "rotate-45")} />
        {joined ? "Voltar ao time anterior" : "Somar um desenvolvedor"}
      </button>
    </>
  );
}

const layers = ["Interface", "Regras e APIs", "Dados", "Publicação"] as const;

function ConsultingScene() {
  const [reviewed, setReviewed] = useState(0);
  return (
    <>
      <div className={styles.world}>
        <ol className={styles.stack}>
          {layers.map((layer, i) => (
            <li
              key={layer}
              className={cn(styles.layer, styles.piece, i < reviewed && styles.checked)}
              style={order(i)}
            >
              {layer}
              <FaCheck aria-hidden="true" />
              {i < reviewed ? <span className="sr-only"> revisada</span> : null}
            </li>
          ))}
        </ol>
      </div>
      <button
        type="button"
        className={styles.action}
        onClick={() => setReviewed((value) => (value === layers.length ? 0 : value + 1))}
      >
        {reviewed === layers.length ? "Recomeçar" : "Revisar a próxima camada"}
      </button>
    </>
  );
}

export const serviceScenes = {
  sites: SitesScene,
  redesign: RedesignScene,
  rebranding: RebrandingScene,
  sistemas: SystemsScene,
  terceirizado: OutsourcingScene,
  consultoria: ConsultingScene,
} as const;
