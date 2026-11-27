"use client";
import { usePathname } from "next/navigation";
import Link from 'next/link';
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaArrowRight, FaLinkedin, FaGithub, FaInstagram, FaTwitter } from "react-icons/fa";
import MagicRings from "./MagicRings";
import logo from "../assets/softgenz.png";
import Image from "next/image";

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
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#050505] pt-16 pb-10">
      {/* MagicRings Interactive Background */}
      <div className="absolute inset-0 z-0 pointer-events-auto opacity-50">
        <MagicRings
          color="#fbbf24"
          colorTwo="#f59e0b"
          ringCount={5}
          followMouse={true}
          mouseInfluence={0.5}
          opacity={0.7}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] pb-12 border-b border-white/10">
          {/* Corporate Brand & HQ */}
          <div className="flex flex-col items-start text-left">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src={logo}
                alt="SOFTGENZ Logo"
                width={44}
                height={44}
                className="h-10 w-auto object-contain pointer-events-none drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]"
              />
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  SOFTGENZ
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-500">
                  Software &amp; Technology Company
                </p>
              </div>
            </div>

            <p className="text-sm font-light leading-relaxed text-gray-400 max-w-sm mb-6">
              Engineering custom software, AI automation, high-performance web platforms, and scalable digital growth systems for organizations worldwide.
            </p>

            <div className="flex flex-col gap-3 text-sm text-gray-300 mb-6">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-amber-500 shrink-0" />
                <span>Nagercoil, Tamil Nadu, India · Serving Worldwide</span>
              </div>
              <Link href="mailto:softgenzservices@gmail.com" className="flex items-center gap-3 hover:text-amber-400 transition-colors">
                <FaEnvelope className="text-amber-500 shrink-0" />
                <span>softgenzservices@gmail.com</span>
              </Link>
              <Link href="tel:+917358847752" className="flex items-center gap-3 hover:text-amber-400 transition-colors">
                <FaPhoneAlt className="text-amber-500 shrink-0" />
                <span>+91 73588 47752</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-amber-400 transition-colors"
              >
                Schedule Consultation <FaArrowRight className="text-[10px]" />
              </Link>
              <Link
                href="https://wa.me/917358847752"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-amber-500/40 hover:text-amber-400 transition-colors"
              >
                <FaWhatsapp className="text-sm text-green-400" /> WhatsApp
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com", icon: <FaLinkedin /> },
                { label: "GitHub", href: "https://github.com", icon: <FaGithub /> },
                { label: "Instagram", href: "https://www.instagram.com", icon: <FaInstagram /> },
                { label: "X / Twitter", href: "https://x.com", icon: <FaTwitter /> },
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-gray-400 hover:border-amber-500/40 hover:text-amber-400 transition-colors"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Solutions Column */}
          <div className="text-left">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-5">
              Solutions
            </h3>
            <ul className="flex flex-col gap-3">
              {solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href) ? "text-amber-400 font-medium" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="text-left">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-5">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href) ? "text-amber-400 font-medium" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialized Practices Column */}
          <div className="text-left">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-5">
              Industry Focus
            </h3>
            <ul className="flex flex-col gap-3">
              {regionalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActiveLink(item.href) ? "text-amber-400 font-medium" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Corporate Bar */}
        <div className="flex flex-col md:flex-row w-full items-center justify-between text-xs font-light tracking-wide text-gray-500 pt-8 gap-4">
          <p>© {new Date().getFullYear()} SOFTGENZ. All rights reserved.</p>
          <div className="flex items-center gap-8">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-gray-300 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
