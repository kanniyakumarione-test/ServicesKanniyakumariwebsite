"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function SeoServicesPage() {
  return (
    <LandingPageLayout
      eyebrow="Technical & Local SEO"
      title="Search Engine Optimization"
      highlight="for Higher Google Rankings"
      description="Rank higher on Google for high-intent customer searches with technical SEO, Schema.org structured data, fast Core Web Vitals, local city landing pages, and clean site architecture."
      heroImage="/images/site/services-growth.jpg"
      snapshotTitle="SEO Snapshot"
      snapshotItems={[
        { label: "Technical Core", value: "Core Web Vitals, canonicals, sitemaps & JSON-LD Schema" },
        { label: "Local & Global", value: "Location landing pages + Google Business Profile alignment" },
        { label: "Business Outcome", value: "Consistent organic enquiries without paying per click" },
      ]}
      bullets={[
        "Technical SEO Audits",
        "Schema.org Structured Data",
        "Local & Regional SEO",
        "On-Page Content Strategy",
      ]}
      idealFor="Service businesses, clinics, hotels, e-commerce brands, and software companies wanting long-term organic traffic."
      deliverable="Clean crawlable architecture, keyword-targeted landing pages, structured data, and Search Console setup."
      ctaTitle="Want more organic traffic from Google?"
      ctaText="Combine fast engineering with structured SEO so your ideal customers find you first when they search."
      sections={[
        {
          title: "Technical & Speed SEO",
          body: "Fix crawl errors, slow load times, duplicate URLs, and mobile layout issues that hold rankings back.",
        },
        {
          title: "Rich Schema & Metadata",
          body: "Implement LocalBusiness, Service, FAQ, and Breadcrumb structured data for stronger Google visibility.",
        },
        {
          title: "Local Search Capture",
          body: "Align your website pages with Google Business Profile signals to dominate city and regional searches.",
        },
        {
          title: "Search Console & Tracking",
          body: "Clean XML sitemaps, indexing requests, and keyword performance tracking so progress stays measurable.",
        },
      ]}
    />
  );
}

