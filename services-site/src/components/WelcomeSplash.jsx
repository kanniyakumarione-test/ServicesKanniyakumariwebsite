"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Exact traced outer contours of public/icon.png (320x320 coordinate space)
const S_CONTOUR =
  "M 101 100 Q 97 116 99 129 Q 105 140 116 149 Q 134 155 186 163 Q 203 171 228 171 L 228 167 Q 222 157 207 146 Q 192 141 144 132 Q 131 127 122 120 Q 125 108 137 97 Q 152 92 170 92 Q 180 95 190 101 Q 197 108 205 123 L 223 105 L 224 100 Q 220 94 202 78 Q 186 71 171 68 Q 142 70 119 80 Q 106 92 101 100 Z";

const G_CONTOUR =
  "M 91 129 Q 84 153 83 169 Q 85 184 94 208 Q 105 223 116 232 Q 137 241 148 242 L 155 240 L 158 242 L 153 245 Q 168 246 183 243 Q 195 238 208 229 Q 217 219 227 198 L 229 174 L 164 174 L 146 192 L 146 194 L 203 194 L 203 198 Q 189 212 169 220 Q 149 220 129 212 Q 120 204 112 192 Q 107 173 107 152 L 91 129 Z";

export default function WelcomeSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    const hideId = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(hideId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black cursor-pointer select-none"
          aria-label="Welcome to SOFTGENZ"
        >
          {/* Logo Stack: Stroke Draw -> Real Metallic Logo Reveal */}
          <div className="relative h-56 w-56 sm:h-64 sm:w-64">
            {/* Layer 1: Exact SVG Stroke Draw */}
            <motion.svg
              viewBox="0 0 320 320"
              className="absolute inset-0 h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ opacity: 1 }}
              animate={{ opacity: [1, 1, 0] }}
              transition={{ duration: 2.1, times: [0, 0.62, 1], ease: "easeInOut" }}
            >
              <motion.path
                d={S_CONTOUR}
                stroke="#f5c96b"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.35, ease: [0.4, 0, 0.2, 1] }}
              />
              <motion.path
                d={G_CONTOUR}
                stroke="#e4e4e7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.45, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              />
            </motion.svg>

            {/* Layer 2: Real Metallic Gold/Dark icon.png Cross-Fade */}
            <motion.img
              src="/icon.png"
              alt="SOFTGENZ Logo"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_0_28px_rgba(245,201,107,0.22)]"
            />
          </div>

          {/* Clean SOFTGENZ Wordmark */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 font-brand text-xl sm:text-2xl font-extrabold uppercase tracking-[0.42em] text-white pl-[0.42em]"
          >
            SOFTGENZ
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
