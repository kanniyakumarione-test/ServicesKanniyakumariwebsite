"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const orbRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const isFine = window.matchMedia?.("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || prefersReduced) return undefined;

    const orb = orbRef.current;
    if (!orb) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let x = -100;
    let y = -100;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let pressed = false;
    let hovering = false;
    let raf = 0;

    const render = () => {
      x += (mouseX - x) * 0.24;
      y += (mouseY - y) * 0.24;
      targetScale = pressed ? 0.72 : hovering ? 3.2 : 1;
      scale += (targetScale - scale) * 0.2;

      orb.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;

      if (
        Math.abs(mouseX - x) > 0.08 ||
        Math.abs(mouseY - y) > 0.08 ||
        Math.abs(targetScale - scale) > 0.005
      ) {
        raf = requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        x = mouseX;
        y = mouseY;
        orb.style.opacity = "1";
      }
      if (e.target instanceof Element) {
        hovering = Boolean(
          e.target.closest("a, button, [role='button'], input, textarea, select, label")
        );
      }
      wake();
    };

    const onDown = () => {
      pressed = true;
      wake();
    };

    const onUp = () => {
      pressed = false;
      wake();
    };

    const onLeave = () => {
      visible = false;
      orb.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998] hidden mix-blend-difference [@media(pointer:fine)]:block"
    >
      <div
        ref={orbRef}
        style={{ opacity: 0, willChange: "transform, opacity" }}
        className="fixed left-0 top-0 h-3.5 w-3.5 rounded-full bg-white transition-opacity duration-150"
      />
    </div>
  );
}
