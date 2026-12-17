"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInbox, FaPaperPlane, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import PaperCrumple from "./PaperCrumple";

function wrapText(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function createBriefDataUrl(form) {
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = 640 * scale;
  canvas.height = 800 * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.scale(scale, scale);

  // Cream paper base
  ctx.fillStyle = "#f4f0e8";
  ctx.fillRect(0, 0, 640, 800);

  // Subtle horizontal notebook lines
  ctx.strokeStyle = "rgba(24, 24, 27, 0.06)";
  ctx.lineWidth = 1;
  for (let y = 140; y < 740; y += 36) {
    ctx.beginPath();
    ctx.moveTo(44, y);
    ctx.lineTo(596, y);
    ctx.stroke();
  }

  // Orange top brand bar
  ctx.fillStyle = "#ea580c";
  ctx.fillRect(0, 0, 640, 14);

  // Header
  ctx.fillStyle = "#ea580c";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("SOFTGENZ", 48, 64);

  ctx.fillStyle = "#52525b";
  ctx.font = "700 14px monospace";
  ctx.fillText("PROJECT BRIEF DISPATCH", 386, 62);

  ctx.strokeStyle = "#18181b";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(48, 86);
  ctx.lineTo(592, 86);
  ctx.stroke();

  // Client Details
  const drawField = (label, value, y) => {
    ctx.fillStyle = "#ea580c";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(label.toUpperCase(), 48, y);

    ctx.fillStyle = "#18181b";
    ctx.font = "700 26px sans-serif";
    ctx.fillText(String(value || "-").slice(0, 38), 48, y + 32);
  };

  drawField("From", form.name || "Client", 132);
  drawField("Phone / WhatsApp", form.phone || "-", 210);
  drawField("Service & Budget", `${form.service} · ${form.budget}`, 288);
  if (form.email) drawField("Email", form.email, 366);

  // Message block
  const msgStartY = form.email ? 450 : 380;
  ctx.fillStyle = "#ea580c";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("PROJECT MESSAGE", 48, msgStartY);

  ctx.fillStyle = "#18181b";
  ctx.font = "500 23px sans-serif";
  const lines = wrapText(ctx, form.message || "Project inquiry brief.", 540).slice(0, 7);
  lines.forEach((line, i) => {
    ctx.fillText(line, 48, msgStartY + 34 + i * 32);
  });

  // Footer stamp
  ctx.strokeStyle = "rgba(234, 88, 12, 0.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(432, 694, 160, 56);
  ctx.fillStyle = "#ea580c";
  ctx.font = "bold 12px monospace";
  ctx.fillText("READY TO SEND", 456, 718);
  ctx.fillStyle = "#52525b";
  ctx.font = "600 11px monospace";
  ctx.fillText("HOLD & DROP ↓", 458, 738);

  return canvas.toDataURL("image/png");
}

export default function BriefPaperPreview({
  form,
  isSubmitting,
  isSent,
  onDispatch,
  onBack,
}) {
  const [paperUrl, setPaperUrl] = useState("");
  const [holding, setHolding] = useState(false);
  const [dropped, setDropped] = useState(false);

  useEffect(() => {
    const url = createBriefDataUrl(form);
    const id = requestAnimationFrame(() => setPaperUrl(url));
    return () => cancelAnimationFrame(id);
  }, [form]);

  const handleStateChange = (next) => {
    setHolding(next === "holding");
  };

  const handleReleasePosition = ({ y, stageHeight }) => {
    if (dropped || isSent || isSubmitting) return;
    if (y >= stageHeight * 0.56) {
      setDropped(true);
      onDispatch();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col justify-between"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-2">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 font-brand text-[11px] font-bold uppercase tracking-wider text-zinc-300 hover:text-[#fb923c] transition-colors disabled:opacity-50"
        >
          <FaArrowLeft className="text-[10px]" /> Edit Brief
        </button>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#fb923c]">
          Hold, Crumple &amp; Drop ↓
        </span>
      </div>

      {/* 3D Paper Crumple Stage */}
      <div className="relative flex-1 min-h-[520px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!dropped && !isSent ? (
            <motion.div
              key="paper-stage"
              exit={{ opacity: 0, y: 120, scale: 0.35 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {paperUrl && (
                <PaperCrumple
                  src={paperUrl}
                  alt="Your SOFTGENZ project brief paper"
                  width={340}
                  height={425}
                  sceneHeight={460}
                  releaseBehavior="stay"
                  crumpleAmount={0.78}
                  crumpleDuration={0.5}
                  foldCount={6}
                  foldSharpness={0.62}
                  wrinkleDepth={0.6}
                  paperColor="#f4f0e8"
                  paperTexture={0.08}
                  shadowOpacity={0.22}
                  draggable
                  returnToOrigin={false}
                  detail={40}
                  onStateChange={handleStateChange}
                  onReleasePosition={handleReleasePosition}
                />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="dispatched"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-1 flex-col items-center justify-center py-20 text-center"
            >
              <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ea580c] text-white shadow-[0_0_32px_rgba(234,88,12,0.45)]">
                <FaCheckCircle className="text-3xl" />
              </span>
              <h3 className="font-brand text-2xl font-extrabold text-white">
                {isSubmitting ? "Dispatching Brief..." : "Brief Received!"}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-zinc-300">
                Your project paper landed safely in the SOFTGENZ inbox.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Open 3D Inbox Basket Target */}
        <div className="relative mx-auto mt-2 w-full max-w-sm">
          {/* Open Back Cavity / Rim */}
          <div
            aria-hidden="true"
            className={`mx-auto h-5 w-[92%] rounded-t-[100%] border-x border-t transition-all duration-300 ${
              holding || dropped || isSent
                ? "border-[#f97316]/80 bg-gradient-to-b from-[#ea580c]/30 to-[#05060a]"
                : "border-white/20 bg-gradient-to-b from-white/[0.08] to-[#05060a]"
            }`}
          />

          {/* Basket Front Body */}
          <div
            className={`relative -mt-1.5 overflow-hidden rounded-b-3xl rounded-t-lg border-x-2 border-b-2 border-t px-5 py-5 text-center transition-all duration-300 ${
              dropped || isSent
                ? "border-[#f97316] bg-gradient-to-b from-[#ea580c]/25 via-[#0b0d14] to-[#05060a] shadow-[0_12px_40px_rgba(234,88,12,0.35),inset_0_2px_0_rgba(255,255,255,0.12)]"
                : holding
                  ? "border-[#f97316] bg-gradient-to-b from-[#ea580c]/20 via-[#0a0c12] to-[#05060a] scale-[1.03] shadow-[0_12px_36px_rgba(234,88,12,0.3),inset_0_2px_0_rgba(255,255,255,0.1)]"
                  : "border-white/15 bg-gradient-to-b from-[#141722]/90 via-[#0a0c12]/95 to-[#05060a] shadow-[inset_0_2px_0_rgba(255,255,255,0.08)]"
            }`}
          >
            {/* Inner Mesh / Ribbed Basket Lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-2 flex justify-between opacity-20"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span key={i} className="h-3 w-[1px] bg-white" />
              ))}
            </div>

            <div className="relative z-10 flex items-center justify-center gap-2.5 text-white">
              <FaInbox className={holding || dropped || isSent ? "text-[#fb923c]" : "text-zinc-400"} />
              <span className="font-brand text-xs font-bold uppercase tracking-[0.18em]">
                {isSent
                  ? "Inside Inbox · Delivered!"
                  : isSubmitting
                    ? "Sending..."
                    : holding
                      ? "Release to Dunk Inside!"
                      : "Drop Ball Inside Inbox"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessibility / Fast Fallback */}
      {!isSent && !dropped && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              setDropped(true);
              onDispatch();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#ea580c] px-6 py-2.5 font-brand text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:bg-[#f97316] transition-colors disabled:opacity-50"
          >
            <FaPaperPlane className="text-[10px]" />
            {isSubmitting ? "Sending..." : "Or Send Instantly"}
          </button>
        </div>
      )}
    </motion.div>
  );
}

