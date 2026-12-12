"use client";
import Services from "../components/Services";
import WorkflowShowcase from "../components/WorkflowShowcase";
import WhyChooseUs from "../components/WhyChooseUs";
import MetricsStrip from "../components/MetricsStrip";
import Testimonials from "../components/Testimonials";
import ContactSection from "../components/ContactSection";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SiteLayout from "../components/SiteLayout";

export default function ServicesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Capabilities"
        title="Digital Solutions for"
        highlight="Businesses Worldwide."
        description="Browse our website development, custom software, automation, SEO, Google Business, Google Ads, and Meta Ads services - delivered remotely for growing businesses everywhere."
      />
      <MetricsStrip />
      <Reveal><Services variant="full" hideHeader={true} /></Reveal>
      <Reveal><WorkflowShowcase /></Reveal>
      <Reveal><WhyChooseUs /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><ContactSection /></Reveal>
    </SiteLayout>
  );
}
