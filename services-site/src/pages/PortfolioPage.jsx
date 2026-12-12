"use client";
import Portfolio from "../components/Portfolio";
import MetricsStrip from "../components/MetricsStrip";
import BeforeAfter from "../components/BeforeAfter";
import WorkflowShowcase from "../components/WorkflowShowcase";
import CaseStudies from "../components/CaseStudies";
import ContactSection from "../components/ContactSection";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SiteLayout from "../components/SiteLayout";

export default function PortfolioPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Selected Work"
        title="See the Kind of Websites and"
        highlight="Digital Projects We Build"
        description="Explore our project samples, case studies, and before-and-after improvements to see the quality of our work firsthand."
      />
      <MetricsStrip />
      <Reveal><Portfolio /></Reveal>
      <Reveal><BeforeAfter /></Reveal>
      <Reveal><WorkflowShowcase /></Reveal>
      <Reveal><CaseStudies /></Reveal>
      <Reveal><ContactSection /></Reveal>
    </SiteLayout>
  );
}
