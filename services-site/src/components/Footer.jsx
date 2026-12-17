"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaCheck, FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";
import HoldButton from "@/components/HoldButton";

export default function Footer() {
  const pathname = usePathname();
  const currentPath = pathname ? pathname.replace(/\/$/, "") || "/" : "/";

  const isActiveLink = (link) => {
    const normalizedLink = link.replace(/\/$/, "") || "/";
    return currentPath === normalizedLink;
  };

  const engineeringLinks = [
    { label: "Custom Software, CRM & ERP", href: "/software-services" },
    { label: "Mobile App Development", href: "/mobile-app-development" },
    { label: "SaaS & MVP Engineering", href: "/saas-mvp-development" },
    { label: "API & Integrations", href: "/api-integration-services" },
    { label: "AI & Automation", href: "/ai-services" },
    { label: "Cloud, DevOps & SLA", href: "/cloud-devops-maintenance" },
  ];

  const growthLinks = [
    { label: "All Solutions", href: "/services" },
    { label: "Technical & Local SEO", href: "/seo-services" },
    { label: "Google Business Profile", href: "/google-business" },
    { label: "Google & Meta Ads", href: "/google-ads-services" },
    { label: "UI/UX & Figma Systems", href: "/ui-ux-design-services" },
    { label: "Web Engineering Nagercoil", href: "/website-developer-in-nagercoil" },
  ];

  const companyLinks = [
    { label: "Home", href: "/" },
    { label: "About Company", href: "/about" },
    { label: "Case Studies", href: "/portfolio" },
    { label: "Careers", href: "/careers" },
    { label: "Pricing & Scopes", href: "/pricing" },
    { label: "Insights & Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ];

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#07080d]/80 pt-12 sm:pt-16 pb-24 sm:pb-10 text-[#f4f1ea]"
    >
      {/* Pure CSS Ambient Glow (0ms per-frame GPU cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#ea580c]/[0.08] blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Smoked-Glass Command Banner */}
        <div className="mb-8 sm:mb-10 rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0b0d14]/70 p-5 sm:p-10 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
          <div className="min-w-0">
            <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#f97316]/30 bg-[#07080d]/70 px-3 py-1 sm:px-3.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316] shadow-[0_0_8px_#f97316]" />
              <p className="font-brand text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.25em] text-[#fb923c] truncate">
                Software &amp; Digital Engineering House
              </p>
            </div>
            <h2 className="font-display text-[clamp(1.65rem,7.2vw,3.75rem)] font-extrabold leading-none tracking-tight text-white">
              SOFTGENZ
            </h2>
            <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-zinc-400">
              Engineering high-speed websites, custom billing/CRM/ERP software, mobile apps, and AI workflows worldwide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ea580c] px-6 sm:px-7 py-3.5 font-brand text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] hover:bg-[#f97316] transition-colors"
            >
              Schedule Consultation <FaArrowRight className="text-[10px]" />
            </Link>
            <HoldButton
              icon={<FaWhatsapp className="text-sm text-[#fb923c]" />}
              doneIcon={<FaCheck className="text-xs" />}
              doneLabel="Opening..."
              backgroundColor="#14161f"
              fillColor="#ea580c"
              textColor="#ffffff"
              fillTextColor="#ffffff"
              size="md"
              radius={999}
              holdTime={1000}
              onHold={() => window.open("https://wa.me/917358847752", "_blank", "noopener,noreferrer")}
              className="w-full sm:w-auto justify-center text-xs font-bold uppercase tracking-[0.14em]"
            >
              Hold for WhatsApp
            </HoldButton>
          </div>
        </div>

        {/* Hairline-Divided 4-Column Architectural Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07]">
          <div className="bg-[#080a10]/90 p-5 sm:p-7">
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fb923c] mb-5">
              01 · Direct Desk
            </h3>
            <div className="flex flex-col gap-3.5 text-sm text-zinc-300">
              <p className="font-medium text-white">Nagercoil, Tamil Nadu · Worldwide</p>
              <Link
                href="mailto:softgenzservices@gmail.com"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm hover:text-[#fb923c] transition-colors"
              >
                <FaEnvelope className="text-xs text-[#fb923c] shrink-0" />
                <span className="truncate">softgenzservices@gmail.com</span>
              </Link>
              <Link
                href="tel:+917358847752"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm hover:text-[#fb923c] transition-colors"
              >
                <FaPhoneAlt className="text-xs text-[#fb923c] shrink-0" />
                <span>+91 73588 47752</span>
              </Link>
              <a
                href="https://share.google/zY0aCTDFnj7pXJ1Sr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm hover:text-[#fb923c] transition-colors"
              >
                <FaMapMarkerAlt className="text-xs text-[#fb923c] shrink-0" />
                <span>Google Business · View on Maps</span>
              </a>
              <p className="mt-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 font-mono text-[11px] text-zinc-400">
                All Days · 9:00 AM - 9:00 PM IST
              </p>
            </div>
          </div>

          <div className="bg-[#080a10]/90 p-5 sm:p-7">
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fb923c] mb-4 sm:mb-5">
              02 · Software &amp; AI
            </h3>
            <ul className="flex flex-col gap-2.5">
              {engineeringLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href)
                        ? "text-[#fb923c] font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#080a10]/90 p-5 sm:p-7">
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fb923c] mb-4 sm:mb-5">
              03 · Growth &amp; Design
            </h3>
            <ul className="flex flex-col gap-2.5">
              {growthLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href)
                        ? "text-[#fb923c] font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#080a10]/90 p-5 sm:p-7">
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fb923c] mb-4 sm:mb-5">
              04 · Company
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href)
                        ? "text-[#fb923c] font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-8 flex flex-col md:flex-row w-full items-center justify-between text-xs text-zinc-500 pt-4 gap-4">
          <p>© {new Date().getFullYear()} SOFTGENZ. All rights reserved.</p>
          <div className="flex items-center gap-8">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
