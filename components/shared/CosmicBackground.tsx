
"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  phase: number;
  speed: number;
  color: string;
};

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Suppress THREE.Clock deprecation warning (react-three-fiber uses it internally)
  useEffect(() => {
    const originalWarn = console.warn;
    console.warn = (...args: any[]) => {
      const message = args[0]?.toString?.() || "";
      if (message.includes("THREE.Clock") && message.includes("deprecated")) {
        return; // Suppress this specific warning
      }
      originalWarn(...args);
    };

    return () => {
      console.warn = originalWarn;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let animationFrame = 0;
    let lastFrame = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(
        1800,
        Math.max(500, Math.round((width * height) / 1500))
      );

      stars = Array.from({ length: starCount }, () => {
        const tint = Math.random();

        let color = "rgb(238, 244, 255)";

        if (tint > 0.91) {
          color = "rgb(255, 222, 181)";
        } else if (tint > 0.72) {
          color = "rgb(174, 204, 255)";
        }

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.35 + Math.random() * 0.55,
          opacity: 0.25 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          speed: 0.2 + Math.random() * 0.65,
          color,
        };
      });

      draw(0);
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);

      context.fillStyle = "#020308";
      context.fillRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = reducedMotion
          ? 1
          : 0.78 +
            Math.sin(time * 0.001 * star.speed + star.phase) * 0.22;

        context.globalAlpha = star.opacity * twinkle;
        context.fillStyle = star.color;

        context.beginPath();
        context.arc(
          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2
        );
        context.fill();
      }

      context.globalAlpha = 1;
    };

    const animate = (time: number) => {
      if (time - lastFrame >= 40) {
        draw(time);
        lastFrame = time;
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);

    if (!reducedMotion) {
      animationFrame = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="global-cosmic-background" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
