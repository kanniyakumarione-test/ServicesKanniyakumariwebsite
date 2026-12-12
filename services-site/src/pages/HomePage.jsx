"use client";
import Hero from "../components/Hero";
import Technologies from "../components/Technologies";
import MetricsStrip from "../components/MetricsStrip";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import CompanyStandards from "../components/CompanyStandards";
import WorkflowShowcase from "../components/WorkflowShowcase";
import ServiceAreas from "../components/ServiceAreas";
import CaseStudies from "../components/CaseStudies";
import Testimonials from "../components/Testimonials";
import ClientTrustStrip from "../components/ClientTrustStrip";
import ContactSection from "../components/ContactSection";
import Reveal from "../components/Reveal";
import SiteLayout from "../components/SiteLayout";

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <Technologies />
      <MetricsStrip />
      <Reveal><ClientTrustStrip /></Reveal>
      <Reveal><WhyChooseUs /></Reveal>
      <Reveal><Services variant="compact" /></Reveal>
      <Reveal><CompanyStandards /></Reveal>
      <Reveal><WorkflowShowcase /></Reveal>
      <Reveal><CaseStudies /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><ServiceAreas /></Reveal>
      <Reveal><ContactSection /></Reveal>
    </SiteLayout>
  );
}
