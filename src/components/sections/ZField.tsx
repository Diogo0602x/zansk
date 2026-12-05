"use client";

import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa6";
import { Z_PATH } from "@/components/ui/BrandMark";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";

type Point = readonly [number, number];

const DEPTH = 70;

/** Vértices do contorno do "Z", centrados na origem. */
const outline: readonly Point[] = (() => {
  const numbers = Z_PATH.match(/\d+/g)!.map(Number);
  return Array.from(
    { length: numbers.length / 2 },
    (_, i): Point => [numbers[i * 2] - 541, numbers[i * 2 + 1] - 540]
  );
})();

/**
 * Fundo em 3D do bloco de chamada: o "Z" do logo extrudado, girando sobre um chão em
 * perspectiva. Canvas 2D, sem biblioteca; para fora da tela e com movimento reduzido.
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

    // Pontos que preenchem a face do "Z".
    const shape = new Path2D(Z_PATH);
    const inside: Point[] = [];
    for (let x = 262; x < 830; x += 21) {
      for (let y = 222; y < 862; y += 21) {
        if (context.isPointInPath(shape, x, y)) inside.push([x - 541, y - 540]);
      }
    }

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let previous = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const draw = () => {
      const t = clock.current;
      const wide = width >= 900;
      context.clearRect(0, 0, width, height);

      // Chão em perspectiva que avança na direção de quem olha.
      const horizon = height * 0.56;
      context.lineWidth = 1;
      for (let i = 0; i < 12; i++) {
        const near = (i + ((t * 0.35) % 1)) / 12;
        const y = horizon + (height - horizon) * near * near;
        context.strokeStyle = `rgba(157,134,255,${near * 0.35})`;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }
      context.strokeStyle = "rgba(157,134,255,0.14)";
      for (let i = -8; i <= 8; i++) {
        context.beginPath();
        context.moveTo(width / 2 + i * width * 0.02, horizon);
        context.lineTo(width / 2 + i * width * 0.16, height);
        context.stroke();
      }

      // Poeira de luz.
      for (let i = 0; i < 60; i++) {
        const x = ((i * 137.5 + t * (6 + (i % 5) * 3)) % (width + 40)) - 20;
        const y = (i * 83.3 + Math.sin(t * 0.6 + i) * 10) % height;
        context.fillStyle = `rgba(233,228,255,${0.15 + (i % 4) * 0.1})`;
        context.fillRect(x, y, i % 7 === 0 ? 2.5 : 1.5, i % 7 === 0 ? 2.5 : 1.5);
      }

      const scale = wide
        ? Math.min(height * 0.82, width * 0.34) / 640
        : Math.min(width * 0.86, height * 0.9) / 640;
      const cx = wide ? width * 0.77 : width / 2;
      const cy = height / 2 + Math.sin(t * 0.9) * 7;
      const yaw = Math.sin(t * 0.45) * 0.75 + pointer.x * 0.6;
      const pitch = -0.12 + pointer.y * 0.35;
      const [sy, cyaw, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];

      const project = ([x, y]: Point, z: number): Point => {
        const x1 = x * cyaw + z * sy;
        const z1 = z * cyaw - x * sy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const k = 1400 / (1400 + z2);
        return [cx + x1 * k * scale, cy + y2 * k * scale];
      };
      const trace = (z: number) => {
        context.beginPath();
        outline.forEach((vertex, i) => {
          const [x, y] = project(vertex, z);
          if (i === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.closePath();
      };

      context.save();
      context.globalAlpha = wide ? 1 : 0.4;
      context.lineJoin = "round";

      trace(DEPTH);
      context.strokeStyle = "rgba(157,134,255,0.45)";
      context.lineWidth = 1.2;
      context.stroke();

      context.beginPath();
      for (const vertex of outline) {
        context.moveTo(...project(vertex, -DEPTH));
        context.lineTo(...project(vertex, DEPTH));
      }
      context.stroke();

      for (const [layer, alpha] of [
        [36, 0.25],
        [0, 0.4],
      ]) {
        context.fillStyle = `rgba(201,190,255,${alpha})`;
        for (const point of inside) {
          const [x, y] = project(point, layer);
          context.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      trace(-DEPTH);
      const fill = context.createLinearGradient(cx - 200, cy - 200, cx + 200, cy + 200);
      fill.addColorStop(0, "rgba(143,115,255,0.55)");
      fill.addColorStop(1, "rgba(255,138,107,0.22)");
      context.fillStyle = fill;
      context.fill();
      context.shadowColor = "rgba(157,134,255,0.9)";
      context.shadowBlur = 18;
      context.strokeStyle = "rgba(233,228,255,0.95)";
      context.lineWidth = 1.6;
      context.stroke();
      context.restore();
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
          className="absolute bottom-3 right-3 z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
        >
          {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
          <span className="sr-only">{paused ? "Retomar" : "Pausar"} o fundo animado</span>
        </button>
      )}
    </>
  );
}
