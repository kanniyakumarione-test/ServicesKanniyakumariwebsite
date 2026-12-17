"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { FaCheck, FaMinus, FaWhatsapp, FaArrowRight, FaShieldAlt } from "react-icons/fa";

const PROJECT_PLANS = [
  {
    name: "Starter Presence",
    inr: "Rs. 5,000",
    usd: "$60 USD",
    tag: "Fast Launch Website",
    timeline: "5 - 7 Days",
    popular: false,
    features: [
      "Single-page responsive website",
      "Mobile-first Next.js performance",
      "WhatsApp & lead form setup",
      "On-page SEO & metadata setup",
      "Google Business Profile guidance",
      "1 Month post-launch support",
    ],
  },
  {
    name: "Business Growth",
    inr: "Rs. 15,000",
    usd: "$180 USD",
    tag: "Most Popular",
    timeline: "7 - 14 Days",
    popular: true,
    features: [
      "Multi-page business website",
      "Technical SEO + Schema.org markup",
      "Google Business Profile optimization",
      "WhatsApp & automated lead capture",
      "Starter Google Ads or Meta Ads setup",
      "Core Web Vitals speed tuning",
      "3 Months priority support",
    ],
  },
  {
    name: "Software, CRM & ERP",
    inr: "Rs. 35,000+",
    usd: "$420+ USD",
    tag: "Custom Systems & AI",
    timeline: "3 - 6 Weeks",
    popular: false,
    features: [
      "Custom Billing / GST / POS / CRM / ERP",
      "Admin dashboard & PostgreSQL database",
      "AI chatbots & workflow automation",
      "Role-based access & PDF/WhatsApp alerts",
      "Cloud deployment & daily backups",
      "100% source code & IP ownership",
      "6 Months engineering SLA support",
    ],
  },
];

const RETAINER_PLANS = [
  {
    name: "Essential Care SLA",
    inr: "Rs. 2,500",
    usd: "$35",
    desc: "Uptime monitoring, security updates, backups, and minor monthly content edits.",
  },
  {
    name: "Growth & SEO Retainer",
    inr: "Rs. 7,500",
    usd: "$95",
    desc: "Ongoing local SEO, Google Business posts, review strategy, and ad optimization.",
  },
  {
    name: "Dedicated Engineering",
    inr: "Rs. 18,000",
    usd: "$220",
    desc: "Monthly sprint hours for new software modules, API integrations, and AI tuning.",
  },
];

const ESTIMATOR_MODULES = [
  { id: "web", label: "Business Website", inr: 8000, usd: 95, days: 7 },
  { id: "software", label: "Billing / CRM / ERP", inr: 25000, usd: 300, days: 18 },
  { id: "mobile", label: "Mobile App (iOS / Android)", inr: 35000, usd: 420, days: 24 },
  { id: "saas", label: "SaaS / Startup MVP", inr: 30000, usd: 360, days: 21 },
  { id: "ai", label: "AI & WhatsApp Automation", inr: 10000, usd: 120, days: 7 },
  { id: "seo", label: "Technical & Local SEO", inr: 6000, usd: 75, days: 5 },
  { id: "ads", label: "Google & Meta Ads Setup", inr: 5000, usd: 65, days: 4 },
];

const MATRIX_ROWS = [
  { label: "Delivery Timeline", starter: "5 - 7 Days", growth: "7 - 14 Days", enterprise: "3 - 6 Weeks" },
  { label: "Source Code & IP Ownership", starter: true, growth: true, enterprise: true },
  { label: "Database & Admin Dashboard", starter: false, growth: "Optional", enterprise: true },
  { label: "Billing, CRM, ERP or POS", starter: false, growth: false, enterprise: true },
  { label: "AI & WhatsApp Automation", starter: "Basic Form", growth: "Lead Routing", enterprise: "Full Pipeline" },
  { label: "Technical SEO & Schema.org", starter: "Core", growth: "Full", enterprise: "Full + Custom" },
  { label: "Post-Launch Support", starter: "1 Month", growth: "3 Months", enterprise: "6 Months" },
];

export default function Pricing({ hideHeader = false }) {
  const [currency, setCurrency] = useState("INR");
  const [selectedIds, setSelectedIds] = useState(["web", "seo"]);
  const [priorityMode, setPriorityMode] = useState(false);
  const [mobileTier, setMobileTier] = useState("growth");

  const toggleModule = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const chosen = ESTIMATOR_MODULES.filter((m) => selectedIds.includes(m.id));
    const baseInr = chosen.reduce((sum, m) => sum + m.inr, 0);
    const baseUsd = chosen.reduce((sum, m) => sum + m.usd, 0);
    const rawDays = chosen.reduce((sum, m) => sum + m.days, 0);

    // Multi-module bundle discount (10% when 2+ selected)
    const bundleDiscount = chosen.length >= 2 ? 0.9 : 1;
    const rushMultiplier = priorityMode ? 1.2 : 1;

    const finalInr = Math.round((baseInr * bundleDiscount * rushMultiplier) / 500) * 500;
    const finalUsd = Math.round((baseUsd * bundleDiscount * rushMultiplier) / 5) * 5;
    const days = Math.max(5, Math.round(rawDays * (priorityMode ? 0.7 : 0.85)));

    return {
      chosen,
      inrText: `Rs. ${finalInr.toLocaleString("en-IN")}`,
      usdText: `$${finalUsd.toLocaleString("en-US")} USD`,
      daysText: `${days} - ${days + 5} Days`,
    };
  }, [selectedIds, priorityMode]);

  const sendEstimateWhatsApp = () => {
    const names = estimate.chosen.map((c) => c.label).join(", ");
    const amount = currency === "INR" ? estimate.inrText : estimate.usdText;
    const msg = `Hello SOFTGENZ, I used the Scope Estimator:\nModules: ${names}\nTimeline: ${
      priorityMode ? "Priority Express" : "Standard"
    } (${estimate.daysText})\nEstimated Scope: ${amount}`;
    window.open(
      `https://wa.me/917358847752?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const renderCell = (val) => {
    if (val === true) return <FaCheck className="mx-auto text-[#fb923c] text-xs" />;
    if (val === false) return <FaMinus className="mx-auto text-zinc-600 text-xs" />;
    return <span className="font-mono text-xs text-zinc-200">{val}</span>;
  };

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-transparent py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {!hideHeader && (
          <div className="mb-8 sm:mb-10 mx-auto max-w-3xl rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-5 sm:p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c]">Pricing &amp; Scopes</p>
            <h2 id="pricing-heading" className="mt-4 text-3xl sm:text-4xl md:text-5xl font-brand font-extrabold leading-tight text-white">
              Transparent{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Service Scopes
              </span>{" "}
              for Growing Organizations
            </h2>
          </div>
        )}

        {/* Currency Switcher */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 px-4 py-3.5 sm:px-6 sm:py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2.5 text-xs text-zinc-300">
            <FaShieldAlt className="text-[#fb923c]" />
            <span>Fixed-scope pricing with 100% source code &amp; IP ownership.</span>
          </div>

          <div className="inline-flex self-start sm:self-auto rounded-full border border-white/10 bg-black/40 p-1">
            {["INR", "USD"].map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-bold transition-all ${
                    active
                      ? "bg-[#ea580c] text-white shadow-[0_0_16px_rgba(234,88,12,0.35)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {code === "INR" ? "INR (Rs.)" : "USD ($)"}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Side-by-Side 3-Column Glass Tiers */}
        <div className="grid gap-6 lg:grid-cols-3 items-stretch">
          {PROJECT_PLANS.map((plan) => {
            const isPopular = plan.popular;
            const displayPrice = currency === "INR" ? plan.inr : plan.usd;
            return (
              <div
                key={plan.name}
                className={`relative flex flex-col justify-between rounded-2xl sm:rounded-3xl border p-5 sm:p-8 backdrop-blur-sm transition-all ${
                  isPopular
                    ? "border-[#f97316]/60 bg-gradient-to-b from-[#ea580c]/[0.18] via-[#07080d]/70 to-[#07080d]/65 shadow-[0_24px_80px_rgba(234,88,12,0.18),inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                    : "border-white/[0.09] bg-[#07080d]/55 shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] hover:border-white/25"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 right-7 rounded-full bg-[#ea580c] px-4 py-1 font-brand text-[10px] font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(234,88,12,0.5)]">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#fb923c]">
                      {plan.tag}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                      {plan.timeline}
                    </span>
                  </div>

                  <h3 className="font-brand text-2xl font-extrabold text-white">{plan.name}</h3>
                  <p className="mt-4 font-brand text-3xl sm:text-4xl font-extrabold tracking-tight text-white whitespace-nowrap">
                    {displayPrice}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-400">
                    One-time project scope
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-200 leading-relaxed">
                        <FaCheck className="mt-1 shrink-0 text-[#fb923c]" size={11} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`mt-8 block w-full rounded-full py-3.5 text-center font-brand text-xs font-bold uppercase tracking-widest transition-all ${
                    isPopular
                      ? "bg-[#ea580c] text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] hover:bg-[#f97316]"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-[#f97316] hover:bg-[#ea580c]"
                  }`}
                >
                  Start Project
                </Link>
              </div>
            );
          })}
        </div>

        {/* 2. Interactive Project Scope & Cost Estimator */}
        <div className="mt-10 sm:mt-14 rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-5 sm:p-10 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-2">
                Interactive Estimator
              </p>
              <h3 className="font-brand text-2xl sm:text-3xl font-extrabold text-white">
                Build Your{" "}
                <span className="font-editorial font-normal italic text-[#f97316]">
                  Custom Scope
                </span>
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-300">
                Select the capabilities you need (2+ modules automatically apply a 10% bundle discount).
              </p>

              <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5">
                {ESTIMATOR_MODULES.map((mod) => {
                  const active = selectedIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`rounded-xl border px-3 py-2.5 sm:px-4 font-brand text-[11px] sm:text-xs font-semibold leading-snug text-left sm:text-center transition-all ${
                        active
                          ? "border-[#f97316] bg-[#ea580c]/20 text-white shadow-[0_0_16px_rgba(234,88,12,0.25)]"
                          : "border-white/[0.09] bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {mod.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setPriorityMode((p) => !p)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11px] font-bold transition-all ${
                    priorityMode
                      ? "border-[#f97316] bg-[#ea580c] text-white"
                      : "border-white/15 bg-white/[0.03] text-zinc-300 hover:border-[#f97316]/60"
                  }`}
                >
                  {priorityMode ? "Priority Express (-30% Time)" : "Standard Delivery Speed"}
                </button>
                <span className="text-[11px] sm:text-xs text-zinc-500">Tap to toggle express delivery</span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#f97316]/40 bg-gradient-to-br from-[#ea580c]/20 via-[#07080d]/85 to-[#07080d]/90 p-5 sm:p-7">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fb923c]">
                Estimated Scope Budget
              </p>
              <p className="mt-2 font-brand text-2xl sm:text-4xl font-extrabold text-white whitespace-nowrap">
                {currency === "INR" ? estimate.inrText : estimate.usdText}
              </p>
              <p className="mt-1 font-mono text-xs text-zinc-300">
                Estimated Delivery: <span className="text-[#fb923c] font-bold">{estimate.daysText}</span>
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                {estimate.chosen.map((c) => (
                  <span
                    key={c.id}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-zinc-200"
                  >
                    {c.label}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={sendEstimateWhatsApp}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#ea580c] px-5 py-3 font-brand text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f97316] transition-colors"
                >
                  <FaWhatsapp className="text-sm" /> Send on WhatsApp
                </button>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-brand text-xs font-bold uppercase tracking-wider text-white hover:border-[#f97316] transition-colors"
                >
                  Brief Form <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Monthly Maintenance & SLA Retainers */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-1">
                Optional Ongoing Support
              </p>
              <h3 className="font-brand text-2xl sm:text-3xl font-extrabold text-white">
                Monthly Care &amp;{" "}
                <span className="font-editorial font-normal italic text-[#f97316]">SLA Retainers</span>
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-400">No mandatory lock-in · Cancel anytime</span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {RETAINER_PLANS.map((ret) => (
              <div
                key={ret.name}
                className="rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-6 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-brand text-lg font-bold text-white">{ret.name}</h4>
                  <p className="mt-2 font-brand text-2xl font-extrabold text-[#fb923c]">
                    {currency === "INR" ? ret.inr : ret.usd}
                    <span className="text-xs font-normal text-zinc-400"> / month</span>
                  </p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-300">{ret.desc}</p>
                </div>
                <Link
                  href="/cloud-devops-maintenance"
                  className="mt-5 inline-flex items-center gap-1.5 font-brand text-[11px] font-bold uppercase tracking-wider text-white hover:text-[#fb923c] transition-colors"
                >
                  View SLA Details &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Side-by-Side Comparison Matrix + Payment Milestones */}
        <div className="mt-10 sm:mt-14 rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#07080d]/55 backdrop-blur-sm overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)]">
          <div className="border-b border-white/[0.08] px-4 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-brand text-lg font-bold text-white">Scope Comparison</h3>
            <div className="flex flex-wrap gap-1.5 sm:gap-2 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 sm:px-3">40% Kickoff</span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 sm:px-3">30% Staging Demo</span>
              <span className="rounded-full border border-[#f97316]/35 bg-[#ea580c]/15 px-2.5 py-1 sm:px-3 text-[#fb923c]">30% Launch &amp; IP</span>
            </div>
          </div>

          {/* Mobile Tabbed View (Zero horizontal cutoff) */}
          <div className="md:hidden p-4">
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-black/40 p-1">
              {[
                { key: "starter", label: "Starter" },
                { key: "growth", label: "Growth" },
                { key: "enterprise", label: "Software" },
              ].map((tier) => {
                const active = mobileTier === tier.key;
                return (
                  <button
                    key={tier.key}
                    type="button"
                    onClick={() => setMobileTier(tier.key)}
                    className={`rounded-lg py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-all ${
                      active
                        ? "bg-[#ea580c] text-white shadow-[0_0_12px_rgba(234,88,12,0.35)]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.07] bg-white/[0.02]">
              {MATRIX_ROWS.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
                  <span className="font-medium text-zinc-200">{row.label}</span>
                  <span className="shrink-0 text-right">{renderCell(row[mobileTier])}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop 4-Column Comparison Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  <th className="px-6 py-4">Feature</th>
                  <th className="px-6 py-4 text-center">Starter</th>
                  <th className="px-6 py-4 text-center text-[#fb923c]">Growth</th>
                  <th className="px-6 py-4 text-center">Software &amp; ERP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-medium text-zinc-200">{row.label}</td>
                    <td className="px-6 py-4 text-center">{renderCell(row.starter)}</td>
                    <td className="px-6 py-4 text-center bg-[#ea580c]/[0.04]">{renderCell(row.growth)}</td>
                    <td className="px-6 py-4 text-center">{renderCell(row.enterprise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
