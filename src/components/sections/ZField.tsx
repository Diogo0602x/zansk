"use client";

import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa6";
import { Z_PATH } from "@/components/ui/BrandMark";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";

type Point = readonly [number, number];

const DEPTH = 62;
/** Cor do "Z" em `public/logo.png`. */
const SILVER = "#b3b3b3";

/** Vértices do contorno do "Z", centrados na origem. */
const outline: readonly Point[] = (() => {
  const numbers = Z_PATH.match(/\d+/g)!.map(Number);
  return Array.from(
    { length: numbers.length / 2 },
    (_, i): Point => [numbers[i * 2] - 541, numbers[i * 2 + 1] - 540]
  );
})();

/** Sentido do contorno, para a normal das laterais apontar para fora. */
const winding = Math.sign(
  outline.reduce((area, [x, y], i) => {
    const [nx, ny] = outline[(i + 1) % outline.length];
    return area + x * ny - nx * y;
  }, 0)
);

/**
 * Fundo em 3D do bloco de chamada: o "Z" prata do logo extrudado, com os anéis da marca.
 * Canvas 2D, sem biblioteca; para fora da tela e com movimento reduzido.
 */
export function ZField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const still = reducedMotion || paused;
  const clock = useRef(1.4);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const host = canvas?.parentElement;
    if (!canvas || !context || !host) return;

    // Mesmo corte do `lg` do Tailwind, que define a posição do texto.
    const desktop = window.matchMedia("(min-width: 1024px)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let previous = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const draw = () => {
      const t = clock.current;
      const wide = desktop.matches;
      context.clearRect(0, 0, width, height);

      // No celular o "Z" ocupa o topo do bloco, acima do texto.
      const scale = wide ? Math.min(height * 0.76, width * 0.31) / 640 : 176 / 640;
      const cx = wide ? width * 0.78 : width / 2;
      const middle = wide ? height / 2 : 128;
      const cy = middle + Math.sin(t * 0.9) * 7;

      // Anéis concêntricos da arte da marca, abrindo devagar.
      context.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const step = (i + ((t * 0.12) % 1)) / 6;
        context.strokeStyle = `rgba(20,21,26,${0.11 * (1 - step)})`;
        context.beginPath();
        context.arc(cx, middle, scale * (260 + step * 520), 0, Math.PI * 2);
        context.stroke();
      }

      // Sombra no chão, que acompanha a flutuação.
      context.save();
      context.translate(cx, middle + scale * 370);
      context.scale(1, 0.14);
      const radius = scale * (270 - Math.sin(t * 0.9) * 18);
      const shadow = context.createRadialGradient(0, 0, 0, 0, 0, radius);
      shadow.addColorStop(0, "rgba(20,21,26,0.22)");
      shadow.addColorStop(1, "rgba(20,21,26,0)");
      context.fillStyle = shadow;
      context.fillRect(-radius, -radius, radius * 2, radius * 2);
      context.restore();

      const yaw = Math.sin(t * 0.45) * 0.55 + pointer.x * 0.6;
      const pitch = -0.12 + pointer.y * 0.35;
      const [sy, cyaw, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];

      const rotate = (x: number, y: number, z: number) => {
        const x1 = x * cyaw + z * sy;
        const z1 = z * cyaw - x * sy;
        return [x1, y * cp - z1 * sp, y * sp + z1 * cp] as const;
      };
      const project = ([x, y]: Point, z: number): Point => {
        const [x1, y1, z1] = rotate(x, y, z);
        const k = 1400 / (1400 + z1);
        return [cx + x1 * k * scale, cy + y1 * k * scale];
      };
      const trace = (points: readonly Point[]) => {
        context.beginPath();
        points.forEach(([x, y], i) => {
          if (i === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.closePath();
      };

      // Laterais em tons de prata, da mais distante para a mais próxima.
      const sides = outline.map((from, i) => {
        const to = outline[(i + 1) % outline.length];
        const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
        const [nx, ny, nz] = rotate(
          ((to[1] - from[1]) / length) * winding,
          ((from[0] - to[0]) / length) * winding,
          0
        );
        // Luz vindo de cima, pela esquerda e pela frente.
        const light = Math.max(0, nx * -0.55 + ny * -0.7 + nz * -0.45);
        return {
          from,
          to,
          depth: rotate((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0)[2],
          tone: Math.round(96 + light * 118),
        };
      });
      sides.sort((a, b) => b.depth - a.depth);

      context.lineJoin = "round";
      context.lineWidth = 1;
      for (const { from, to, tone } of sides) {
        trace([project(from, -DEPTH), project(to, -DEPTH), project(to, DEPTH), project(from, DEPTH)]);
        context.fillStyle = context.strokeStyle = `rgb(${tone},${tone},${tone})`;
        context.fill();
        context.stroke();
      }

      trace(outline.map((vertex) => project(vertex, -DEPTH)));
      context.fillStyle = SILVER;
      context.fill();
      context.strokeStyle = "rgba(255,255,255,0.85)";
      context.lineWidth = 1.4;
      context.stroke();
    };

    const loop = (now: number) => {
      clock.current += Math.min(0.05, (now - (previous || now)) / 1000);
      previous = now;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      draw();
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    resize.observe(host);

    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !still && !frame) {
        previous = 0;
        frame = requestAnimationFrame(loop);
      }
    });
    sight.observe(host);

    const section = host.parentElement ?? host;
    const follow = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      pointer.tx = (event.clientX - box.left) / box.width - 0.5;
      pointer.ty = (event.clientY - box.top) / box.height - 0.5;
    };
    if (!still) section.addEventListener("pointermove", follow);

    return () => {
      resize.disconnect();
      sight.disconnect();
      section.removeEventListener("pointermove", follow);
      cancelAnimationFrame(frame);
    };
  }, [still]);

  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <canvas ref={canvasRef} className="size-full" />
      </div>
      {reducedMotion ? null : (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full border border-white bg-white/70 text-ink backdrop-blur-md hover:bg-white"
        >
          {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
          <span className="sr-only">{paused ? "Retomar" : "Pausar"} o fundo animado</span>
        </button>
      )}
    </>
  );
}
