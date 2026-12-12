"use client";
import React from 'react';
import LogoLoop from './LogoLoop';
import { 
  SiReact, 
  SiNextdotjs, 
  SiTailwindcss, 
  SiFramer, 
  SiNodedotjs, 
  SiTypescript, 
  SiPython, 
  SiPostgresql, 
  SiMongodb, 
  SiVercel,
  SiDocker,
  SiGithub,
  SiGraphql,
  SiPrisma,
  SiRedis,
  SiFigma,
  SiOpenai,
  SiKubernetes,
  SiSupabase,
  SiStripe
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

const techList = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Python", Icon: SiPython },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Redis", Icon: SiRedis },
  { name: "Prisma", Icon: SiPrisma },
  { name: "GraphQL", Icon: SiGraphql },
  { name: "Supabase", Icon: SiSupabase },
  { name: "AWS", Icon: FaAws },
  { name: "Vercel", Icon: SiVercel },
  { name: "Docker", Icon: SiDocker },
  { name: "Kubernetes", Icon: SiKubernetes },
  { name: "GitHub", Icon: SiGithub },
  { name: "Figma", Icon: SiFigma },
  { name: "Stripe", Icon: SiStripe },
  { name: "OpenAI", Icon: SiOpenai },
  { name: "Framer", Icon: SiFramer }
];

export default function Technologies() {
  const renderPill = ({ name, Icon }) => ({
    node: (
      <div className="flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 mx-2 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] group cursor-default hover:border-[#f97316]/50 hover:bg-[#ea580c]/[0.08] transition-all">
        <Icon className="text-xl md:text-2xl text-[#fb923c] group-hover:scale-110 transition-transform duration-200" />
        <span className="font-brand text-xs md:text-sm font-semibold tracking-wide text-zinc-200 group-hover:text-white transition-colors">
          {name}
        </span>
      </div>
    ),
  });

  const topRow = techList.slice(0, 11).map(renderPill);
  const bottomRow = techList.slice(11).map(renderPill);

  return (
    <section className="relative w-full py-12 overflow-hidden border-b border-white/10 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 px-5 py-3.5 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316]" />
            <h2 className="font-brand text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-zinc-200 whitespace-nowrap">
              Core Engineering Stack
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#fb923c] whitespace-nowrap pl-4 sm:pl-0">
            21+ Production Tools
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <LogoLoop
          logos={topRow}
          speed={36}
          direction="left"
          logoHeight={48}
          gap={12}
          fadeOut={true}
          fadeOutColor="#07080d"
          scaleOnHover={false}
          ariaLabel="Frontend and backend technologies"
        />
        <LogoLoop
          logos={bottomRow}
          speed={32}
          direction="right"
          logoHeight={48}
          gap={12}
          fadeOut={true}
          fadeOutColor="#07080d"
          scaleOnHover={false}
          ariaLabel="Cloud, AI, and infrastructure technologies"
        />
      </div>
    </section>
  );
}
