"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function UiUxDesignPage() {
  return (
    <LandingPageLayout
      eyebrow="Product UI/UX Design"
      title="High-Conversion UI/UX &"
      highlight="Figma Design Systems"
      description="We craft clean, intuitive interfaces, interactive Figma prototypes, and scalable design systems for websites, SaaS dashboards, and mobile applications."
      heroImage="/images/site/services-creative.jpg"
      snapshotTitle="Design Snapshot"
      snapshotItems={[
        { label: "Deliverables", value: "Wireframes, Figma UI kits, interactive prototypes & tokens" },
        { label: "Focus", value: "Clarity, mobile ergonomics, accessibility & conversion flow" },
        { label: "Handoff", value: "Developer-ready Figma files and Tailwind-aligned specs" },
      ]}
      bullets={[
        "Interactive Figma Prototypes",
        "SaaS & App Interfaces",
        "Design Systems & Tokens",
        "UX Conversion Audits",
      ]}
      idealFor="Founders preparing to build a product, companies redesigning outdated software, and high-growth websites."
      deliverable="Organized Figma source files, reusable component libraries, responsive breakpoints, and style guides."
      ctaTitle="Need a modern interface users love?"
      ctaText="Great engineering starts with clear, friction-free design. Let us prototype your product before a single line of code is written."
      sections={[
        {
          title: "User Flow & Wireframing",
          body: "Map out clear customer journeys and remove friction before committing to development.",
        },
        {
          title: "High-Craft Visual UI",
          body: "Custom typography, color hierarchy, and responsive layouts built specifically for your brand.",
        },
        {
          title: "Component Design Systems",
          body: "Reusable buttons, forms, tables, and tokens that keep your entire product consistent as it scales.",
        },
        {
          title: "Clickable Prototypes",
          body: "Test real interactions with stakeholders and early customers in Figma prior to full build.",
        },
      ]}
    />
  );
}

