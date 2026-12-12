"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaCheck } from "react-icons/fa";
import GradientWaves from "@/components/GradientWaves";
import HoldButton from "@/components/HoldButton";

export default function Footer() {
  const pathname = usePathname();
  const currentPath = pathname ? pathname.replace(/\/$/, "") || "/" : "/";

  const isActiveLink = (link) => {
    const normalizedLink = link.replace(/\/$/, "") || "/";
    return currentPath === normalizedLink;
  };

  const solutionLinks = [
    { label: "Custom Software", href: "/software-services" },
    { label: "AI & Automation", href: "/ai-services" },
    { label: "Workflow Automation", href: "/automation-services" },
    { label: "Web Platforms", href: "/services" },
    { label: "Performance Marketing", href: "/google-ads-services" },
    { label: "Google Business", href: "/google-business" },
  ];

  const companyLinks = [
    { label: "Home", href: "/" },
    { label: "About Company", href: "/about" },
    { label: "Case Studies", href: "/portfolio" },
    { label: "Careers", href: "/careers" },
    { label: "Pricing & Plans", href: "/pricing" },
    { label: "Insights & Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  const regionalLinks = [
    { label: "Web Engineering Nagercoil", href: "/website-developer-in-nagercoil" },
    { label: "Digital Growth Nagercoil", href: "/digital-marketing-agency-nagercoil" },
    { label: "Hospitality Platforms", href: "/hotel-resort-website-design-kanyakumari" },
    { label: "E-Commerce Systems", href: "/ecommerce-website-developer-nagercoil" },
    { label: "Healthcare Portals", href: "/hospital-clinic-website-design-kanyakumari" },
    { label: "AI Customer Automation", href: "/ai-automation-customer-service" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#07080d] text-[#f4f1ea] pt-20 pb-12 border-t border-white/[0.08]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <GradientWaves
          horizonColor="#1c0d06"
          waveColor="#ea580c"
          crestColor="#fb923c"
          backgroundColor="transparent"
          speed={0.35}
          amplitude={2.2}
          relief={1}
          lightAngle={120}
          opacity={0.55}
          quality="low"
          dpr={1}
          mouseInteraction
          swellOnClick
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080d]/90 via-[#07080d]/60 to-[#07080d]/85" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="border-b border-white/10 pb-14 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              Software &amp; Digital Engineering House
            </p>
            <h2 className="font-display text-[2.25rem] sm:text-6xl md:text-7xl font-extrabold leading-none tracking-tight text-white">
              SOFTGENZ
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-[#ea580c] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#c2410c] transition-colors"
            >
              Schedule Consultation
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
              className="text-xs font-bold uppercase tracking-[0.14em]"
            >
              Hold for WhatsApp
            </HoldButton>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-white/10">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/50 mb-4">
              Direct Contact
            </h3>
            <div className="flex flex-col gap-3 text-sm text-white/80">
              <p>Nagercoil, Tamil Nadu · Worldwide</p>
              <Link href="mailto:softgenzservices@gmail.com" className="inline-flex items-center gap-2 hover:text-[#fb923c] transition-colors">
                <FaEnvelope className="text-xs text-[#fb923c]" /> softgenzservices@gmail.com
              </Link>
              <Link href="tel:+917358847752" className="inline-flex items-center gap-2 hover:text-[#fb923c] transition-colors">
                <FaPhoneAlt className="text-xs text-[#fb923c]" /> +91 73588 47752
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/50 mb-4">
              Solutions
            </h3>
            <ul className="flex flex-col gap-2.5">
              {solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href) ? "text-[#fb923c] font-semibold" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/50 mb-4">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href) ? "text-[#fb923c] font-semibold" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/50 mb-4">
              Industry Focus
            </h3>
            <ul className="flex flex-col gap-2.5">
              {regionalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href) ? "text-[#fb923c] font-semibold" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full items-center justify-between text-xs text-white/50 pt-8 gap-4">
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
