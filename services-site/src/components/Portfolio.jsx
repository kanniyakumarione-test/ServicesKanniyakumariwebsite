"use client";
import Link from "next/link";
import { FaArrowUpRightFromSquare, FaWhatsapp } from "react-icons/fa6";

const projects = [
  {
    title: "Kanniyakumari One",
    link: "https://kanniyakumarione.com",
    image: "/images/portfolio/kanniyakumarione.png",
    desc: "The central digital platform providing utility tools, local tracking, and business services for the Kanniyakumari region.",
    tech: ["React", "Next.js", "Full-Stack"],
    result: "Centralized local services into a single accessible portal.",
  },
  {
    title: "Jiya's Bridal Studio",
    link: "https://jiyasbridalstudio.com",
    image: "/images/portfolio/jiyasbridalstudio.png",
    desc: "A premium portfolio and booking website designed for a high-end bridal makeup studio.",
    tech: ["React", "Tailwind CSS", "UI/UX"],
    result: "Elevated brand presence and streamlined customer inquiry flow.",
  },
  {
    title: "Tamil Bible Online",
    link: "https://tamilbible.kanniyakumarione.com",
    image: "/images/portfolio/tamilbible.png",
    desc: "A fast, accessible digital reading platform designed for the Tamil-speaking community with instant search.",
    tech: ["Next.js", "API Integration", "Web Apps"],
    result: "Delivered a high-speed reading experience for thousands of users.",
  },
  {
    title: "Roshinth Electrical Works",
    link: "https://roshinth-electrical-works.vercel.app/",
    image: "/images/portfolio/roshinth-electrical.png",
    desc: "A professional service website highlighting electrical contracting expertise with service catalogs and lead forms.",
    tech: ["React", "Vercel", "Tailwind"],
    result: "Established a strong online presence to capture local service requests.",
  },
  {
    title: "Digital Invitation Platform",
    link: "https://invitation.kanniyakumarione.com",
    image: "/images/portfolio/invitation.png",
    desc: "An interactive web application allowing users to create, customize, and share digital event invitations.",
    tech: ["React", "Canvas", "UI Design"],
    result: "Replaced traditional paper invites with an interactive digital platform.",
  },
  {
    title: "KKOne URL Shortener",
    link: "https://kkoneurl.kanniyakumarione.com",
    image: "/images/portfolio/kkoneurl.png",
    desc: "A custom URL shortening service built to provide branded, concise links for businesses and marketing campaigns.",
    tech: ["React", "Node.js", "Database"],
    result: "Simplified link sharing and improved click tracking metrics.",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="bg-transparent py-16 border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#07080d]/55 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f97316]/55"
            >
              <div>
                {/* Live Screenshot Browser Preview */}
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Preview ${project.title}`}
                  className="block border-b border-white/[0.08] bg-black/40"
                >
                  <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-[#f97316]/60" />
                    </div>
                    <span className="font-mono text-[9px] text-zinc-500 truncate max-w-[180px]">
                      {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0c12]">
                    <img
                      src={project.image}
                      alt={`${project.title} website screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-editorial text-lg italic text-[#f97316]">
                      0{idx + 1}
                    </span>
                    <Link
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white group-hover:border-[#f97316] group-hover:bg-[#ea580c] group-hover:text-white transition-all"
                    >
                      <FaArrowUpRightFromSquare className="text-[11px]" />
                    </Link>
                  </div>

                  <h3 className="font-brand text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {project.desc}
                  </p>
                  <p className="mt-4 rounded-xl border border-[#f97316]/25 bg-[#ea580c]/[0.08] px-4 py-2.5 text-xs font-semibold text-zinc-100">
                    {project.result}
                  </p>
                </div>
              </div>

              <div className="mx-6 mb-6 flex flex-wrap gap-2 pt-4 border-t border-white/[0.08]">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-10 md:p-14 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] text-center text-[#f4f1ea]">
          <h3 className="text-3xl font-brand font-extrabold tracking-tight md:text-4xl text-white">
            Want to See More Work?
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300">
            We share detailed walkthroughs, live demos, and industry-specific examples directly. Reach out and we will send relevant samples for your sector.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-[#ea580c] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] hover:bg-[#f97316] transition-colors"
            >
              Request Custom Demo
            </Link>
            <Link
              href="https://wa.me/917358847752"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:border-[#f97316] transition-colors"
            >
              <FaWhatsapp className="text-sm text-[#fb923c]" /> WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
