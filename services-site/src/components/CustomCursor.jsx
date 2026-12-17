"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const arrowRef = useRef(null);
  const pulseRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const isFine = window.matchMedia?.("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || prefersReduced) return undefined;

    const arrow = arrowRef.current;
    const pulse = pulseRef.current;
    if (!arrow || !pulse) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let lastX = -100;
    let tilt = 0;
    let targetTilt = 0;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let raf = 0;

    const render = () => {
      tilt += (targetTilt - tilt) * 0.22;
      targetTilt *= 0.85;

      const scale = pressed ? 0.82 : hovering ? 1.16 : 1;
      arrow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${scale})`;

      if (Math.abs(tilt) > 0.1 || Math.abs(targetTilt) > 0.1) {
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
        lastX = mouseX;
        arrow.style.opacity = "1";
      }

      const vx = mouseX - lastX;
      lastX = mouseX;
      targetTilt = Math.max(-14, Math.min(14, vx * 0.45));

      if (e.target instanceof Element) {
        const isInteractive = Boolean(
          e.target.closest("a, button, [role='button'], input, textarea, select, label")
        );
        if (isInteractive !== hovering) {
          hovering = isInteractive;
          arrow.dataset.hover = isInteractive ? "true" : "false";
        }
      }
      wake();
    };

    const onDown = (e) => {
      pressed = true;
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      pulse.classList.remove("animate-ping-once");
      void pulse.offsetWidth;
      pulse.classList.add("animate-ping-once");
      wake();
    };

    const onUp = () => {
      pressed = false;
      wake();
    };

    const onLeave = () => {
      visible = false;
      arrow.style.opacity = "0";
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
      className="pointer-events-none fixed inset-0 z-[9998] hidden [@media(pointer:fine)]:block"
    >
      <style>{`
        @keyframes sg-cursor-ripple {
          0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(2.2); opacity: 0; }
        }
        .animate-ping-once {
          animation: sg-cursor-ripple 420ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Click Ripple Ring */}
      <div
        ref={pulseRef}
        style={{ opacity: 0 }}
        className="fixed left-0 top-0 h-6 w-6 rounded-full border border-[#f97316]"
      />

      {/* Custom Vector Pointer Arrow */}
      <div
        ref={arrowRef}
        data-hover="false"
        style={{ opacity: 0, willChange: "transform, opacity", transformOrigin: "2px 2px" }}
        className="group fixed left-0 top-0 transition-opacity duration-150"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]"
        >
          <path
            d="M3.5 2.5L19.5 11.2L12.2 13.4L9.2 20.5L3.5 2.5Z"
            className="fill-[#fff4e6] stroke-[#ea580c] transition-colors duration-150 group-data-[hover=true]:fill-[#f97316] group-data-[hover=true]:stroke-[#fff4e6]"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
