"use client";
import Pricing from "../components/Pricing";
import WorkflowShowcase from "../components/WorkflowShowcase";
import Faq from "../components/Faq";
import ContactSection from "../components/ContactSection";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SiteLayout from "../components/SiteLayout";

export default function PricingPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Pricing & Scopes"
        title="Clear Service Packages for"
        highlight="Growing Businesses"
        description="Compare service packages, support levels, and project scope options so you can choose the right starting point for your business."
      />
      <Reveal><Pricing hideHeader={true} /></Reveal>
      <Reveal><WorkflowShowcase /></Reveal>
      <Reveal><Faq /></Reveal>
      <Reveal><ContactSection /></Reveal>
    </SiteLayout>
  );
}
