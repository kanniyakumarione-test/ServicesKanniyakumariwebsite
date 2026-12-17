"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaMagnifyingGlass,
  FaXmark,
  FaHouse,
  FaLayerGroup,
  FaBriefcase,
  FaBuilding,
  FaTag,
} from "react-icons/fa6";

const RAIL_LINKS = [
  { num: "01", name: "Home", href: "/", Icon: FaHouse },
  { num: "02", name: "Solutions", href: "/services", Icon: FaLayerGroup },
  { num: "03", name: "Work", href: "/portfolio", Icon: FaBriefcase },
  { num: "04", name: "Company", href: "/about", Icon: FaBuilding },
  { num: "05", name: "Pricing", href: "/pricing", Icon: FaTag },
];

const COMMAND_ITEMS = [
  { group: "Navigate", name: "Home", href: "/", tag: "Main" },
  { group: "Navigate", name: "About SOFTGENZ", href: "/about", tag: "Company" },
  { group: "Navigate", name: "Case Studies", href: "/portfolio", tag: "Work" },
  { group: "Navigate", name: "Pricing & Scopes", href: "/pricing", tag: "Plans" },
  { group: "Navigate", name: "Careers", href: "/careers", tag: "Hiring" },
  { group: "Navigate", name: "Insights & Blog", href: "/blog", tag: "Journal" },
  { group: "Navigate", name: "FAQ", href: "/faq", tag: "Help" },
  { group: "Navigate", name: "Contact & Brief", href: "/contact", tag: "Start" },
  { group: "Solutions", name: "All Solutions", href: "/services", tag: "Overview" },
  { group: "Solutions", name: "Custom Software, CRM & ERP", href: "/software-services", tag: "Systems" },
  { group: "Solutions", name: "Mobile App Development", href: "/mobile-app-development", tag: "iOS / Android" },
  { group: "Solutions", name: "SaaS & MVP Engineering", href: "/saas-mvp-development", tag: "SaaS" },
  { group: "Solutions", name: "API & System Integrations", href: "/api-integration-services", tag: "APIs" },
  { group: "Solutions", name: "UI/UX & Figma Systems", href: "/ui-ux-design-services", tag: "Design" },
  { group: "Solutions", name: "Cloud, DevOps & SLA", href: "/cloud-devops-maintenance", tag: "Cloud" },
  { group: "Solutions", name: "Technical & Local SEO", href: "/seo-services", tag: "SEO" },
  { group: "Solutions", name: "AI & Automation", href: "/ai-services", tag: "AI" },
  { group: "Solutions", name: "Workflow Automation", href: "/automation-services", tag: "Ops" },
  { group: "Solutions", name: "Google Business", href: "/google-business", tag: "Local SEO" },
  { group: "Solutions", name: "Google Ads", href: "/google-ads-services", tag: "Growth" },
];

export default function Navbar() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const currentPath = pathname ? pathname.replace(/\/$/, "") || "/" : "/";

  const { scrollYProgress } = useScroll();
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (paletteOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [paletteOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_ITEMS;
    return COMMAND_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
    );
  }, [query]);

  const grouped = useMemo(() => {
    const map = {};
    for (const item of filtered) {
      if (!map[item.group]) map[item.group] = [];
      map[item.group].push(item);
    }
    return Object.entries(map);
  }, [filtered]);

  const handleSelect = (href) => {
    setPaletteOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <>
      {/* LEFT EDGE: Vertical Kinetic Glass Rail (Desktop) */}
      <aside
        aria-label="Primary vertical navigation"
        className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-3"
      >
        {/* Station Spine with Live Vertical Scroll Filament */}
        <div className="relative flex flex-col items-center gap-1 rounded-2xl border border-white/[0.09] bg-[#07080d]/60 p-1.5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          {/* Vertical Scroll Filament */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2.5 top-3 bottom-3 w-[2px] rounded-full bg-white/[0.08] overflow-hidden"
          >
            <motion.div
              style={{ scaleY: smoothScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#fff4e6] via-[#fb923c] to-[#ea580c] shadow-[0_0_8px_#f97316]"
            />
          </div>

          {RAIL_LINKS.map(({ num, name, href, Icon }) => {
            const active = currentPath === href;
            return (
              <Link
                key={href}
                href={href}
                aria-label={name}
                className={`group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                  active
                    ? "bg-gradient-to-br from-[#ea580c] to-[#c2410c] text-white shadow-[0_0_20px_rgba(234,88,12,0.4)]"
                    : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon className="text-sm" />

                {/* Slide-out Smoked-Glass Label Tooltip */}
                <span className="pointer-events-none absolute left-full ml-3 flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.1] bg-[#07080d]/85 px-3.5 py-1.5 opacity-0 -translate-x-2 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                  <span className="font-editorial italic text-[11px] text-[#fb923c]">
                    {num}
                  </span>
                  <span className="font-brand text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    {name}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </aside>

      {/* TOP CORNERS: Minimalist Floating Command Trigger & Mobile Header */}
      <header className="pointer-events-none fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Top-Left Brand Anchor */}
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-[#07080d]/65 px-4 py-2 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-[#f97316]/60 transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-[#f97316] shadow-[0_0_8px_#f97316]" />
            <span className="font-brand text-xs sm:text-sm font-extrabold uppercase tracking-[0.26em] text-white">
              SOFTGENZ
            </span>
          </Link>

          {/* Right Corner: Ctrl+K Command Trigger + Start Project CTA */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command navigation (Ctrl+K)"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#07080d]/65 px-3.5 py-2 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-[#f97316]/60 transition-all"
            >
              <FaMagnifyingGlass className="text-[11px] text-[#fb923c]" />
              <span className="font-brand text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-200 group-hover:text-white">
                Explore
              </span>
              <kbd className="hidden sm:inline-block rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9px] text-zinc-400">
                Ctrl K
              </kbd>
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ea580c] to-[#f97316] px-4 py-2 font-brand text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] hover:brightness-110 transition-all"
            >
              Start Project
              <FaArrowUpRightFromSquare className="text-[9px]" />
            </Link>
          </div>
        </div>
      </header>

      {/* SPOTLIGHT COMMAND PALETTE OVERLAY (Ctrl+K) */}
      <AnimatePresence>
        {paletteOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setPaletteOpen(false)}
              className="fixed inset-0 bg-[#07080d]/75 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: -18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/[0.12] bg-[#07080d]/95 backdrop-blur-md shadow-[0_32px_90px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.1)]"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
                <FaMagnifyingGlass className="text-sm text-[#fb923c] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a page, solution, or service..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close command menu"
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-zinc-400 hover:text-white transition-colors"
                >
                  <FaXmark className="text-xs" />
                </button>
              </div>

              {/* Filtered Command List */}
              <div className="max-h-[55vh] overflow-y-auto p-3" data-lenis-prevent="true">
                {grouped.length === 0 ? (
                  <p className="py-10 text-center text-sm text-zinc-500">
                    No pages match &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  grouped.map(([group, items]) => (
                    <div key={group} className="mb-3 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                        {group}
                      </p>
                      <div className="space-y-0.5">
                        {items.map((item) => {
                          const active = currentPath === item.href;
                          return (
                            <button
                              key={item.href}
                              type="button"
                              onClick={() => handleSelect(item.href)}
                              className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-all ${
                                active
                                  ? "bg-gradient-to-r from-[#ea580c]/25 to-transparent text-[#fb923c]"
                                  : "text-zinc-200 hover:bg-white/[0.06] hover:text-white"
                              }`}
                            >
                              <span className="font-brand text-sm font-semibold">
                                {item.name}
                              </span>
                              <span className="flex items-center gap-2">
                                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                                  {item.tag}
                                </span>
                                <span className="text-xs text-zinc-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#fb923c]">
                                  &rarr;
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Hint */}
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-black/30 px-5 py-2.5 text-[10px] font-mono text-zinc-500">
                <span>SOFTGENZ · Command Index</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
