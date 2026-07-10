"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

type StageState = {
  progress: number;
  mouseInfluence: number;
  pointerX: number;
  pointerY: number;
  tone: string;
};

const views = [
  { src: "/images/buddha-head-front.png" },
  { src: "/images/buddha-head-side.png" },
  { src: "/images/buddha-head-back-real.png" },
];

function fadeBand(progress: number, center: number, width: number) {
  return Math.max(0, 1 - Math.abs(progress - center) / width);
}

export function BuddhaPresence() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<StageState>({
    progress: 0,
    mouseInfluence: 0,
    pointerX: 0,
    pointerY: 0,
    tone: "idle",
  });
  const [state, setState] = useState<StageState>({
    progress: 0,
    mouseInfluence: 0,
    pointerX: 0,
    pointerY: 0,
    tone: "idle",
  });

  const viewStyles = useMemo(() => {
    const progress = state.progress;
    const front = Math.max(0, 1 - progress * 2.35);
    const side = fadeBand(progress, 0.5, 0.32);
    const back = Math.max(0, (progress - 0.64) / 0.3);

    return [
      Math.min(1, front),
      Math.min(0.95, side),
      Math.min(1, back),
    ];
  }, [state.progress]);

  const scale = 1.22 - state.progress * 0.48;
  const pointerX = state.pointerX * state.mouseInfluence;
  const pointerY = state.pointerY * state.mouseInfluence;
  const rotateY = pointerX * 7 + state.progress * 18;
  const rotateX = pointerY * -4;
  const xOffset = pointerX * 22 + state.progress * -42;
  const yOffset = pointerY * 16 + state.progress * 30;
  const toneClass = `buddha-stage buddha-stage--${state.tone}`;

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const root = document.documentElement;
        const maxScroll = root.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        const heroExit = window.innerHeight * 0.78;
        const mouseInfluence = Math.max(0, 1 - window.scrollY / heroExit);

        setState((current) => ({
          ...current,
          mouseInfluence,
          progress: Math.max(0, Math.min(1, progress)),
        }));
        frame = 0;
      });
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const pointerX = event.clientX / window.innerWidth - 0.5;
      const pointerY = event.clientY / window.innerHeight - 0.5;

      setState((current) => ({
        ...current,
        pointerX,
        pointerY,
      }));
    };

    const enter = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      setState((current) => ({
        ...current,
        tone: target.dataset.buddhaTone ?? "active",
      }));
    };

    const leave = () => {
      setState((current) => ({
        ...current,
        tone: "idle",
      }));
    };

    const bindHoverTargets = () => {
      document.querySelectorAll<HTMLElement>("[data-buddha-tone]").forEach((target) => {
        target.addEventListener("pointerenter", enter);
        target.addEventListener("pointerleave", leave);
      });
    };

    update();
    bindHoverTargets();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", move);
      document.querySelectorAll<HTMLElement>("[data-buddha-tone]").forEach((target) => {
        target.removeEventListener("pointerenter", enter);
        target.removeEventListener("pointerleave", leave);
      });
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let animation = 0;
    let width = 0;
    let height = 0;
    const particles = Array.from({ length: 72 }, (_, index) => ({
      seed: index * 19.17,
      x: 0.58 + Math.random() * 0.28,
      y: 0.18 + Math.random() * 0.68,
      radius: 0.6 + Math.random() * 1.8,
      speed: 0.002 + Math.random() * 0.006,
    }));

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const render = (time: number) => {
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "screen";

      const current = stateRef.current;
      particles.forEach((particle) => {
        const drift = Math.sin(time * particle.speed + particle.seed);
        const x =
          width * particle.x +
          drift * 42 +
          current.pointerX * current.mouseInfluence * 34;
        const y = height * particle.y + Math.cos(time * particle.speed + particle.seed) * 26;
        const active = current.tone === "idle" ? 0.28 : 1;
        const alpha = (0.08 + current.progress * 0.22) * active;

        context.beginPath();
        context.fillStyle = `rgba(214, 202, 176, ${alpha})`;
        context.arc(x, y, particle.radius * active, 0, Math.PI * 2);
        context.fill();
      });

      animation = window.requestAnimationFrame(render);
    };

    resize();
    animation = window.requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animation);
    };
  }, []);

  return (
    <div className={toneClass} aria-hidden="true">
      <canvas ref={canvasRef} className="buddha-particles" />
      <div className="buddha-orbit">
        <div
          className="buddha-head"
          style={{
            transform: `translate3d(calc(-50% + ${xOffset}px), calc(-50% + ${yOffset}px), 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
          }}
        >
          {views.map((view, index) => (
            <img
              key={view.src}
              src={view.src}
              alt=""
              className="buddha-view"
              style={{ opacity: viewStyles[index] }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
