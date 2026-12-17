"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function CloudDevopsPage() {
  return (
    <LandingPageLayout
      eyebrow="Cloud, DevOps & SLA"
      title="Cloud Hosting, Security &"
      highlight="Monthly Maintenance"
      description="Keep your websites and business software fast, secure, and always online with automated backups, CI/CD pipelines, uptime monitoring, and ongoing engineering support."
      heroImage="/images/site/standards-security.jpg"
      snapshotTitle="Reliability Snapshot"
      snapshotItems={[
        { label: "Infrastructure", value: "AWS, Vercel, Docker, Managed PostgreSQL & CDN" },
        { label: "Protection", value: "Automated daily backups, SSL/TLS, security patching" },
        { label: "Target Uptime", value: "99.9% availability with proactive alerts" },
      ]}
      bullets={[
        "AWS & Vercel Cloud Setup",
        "Automated Daily Backups",
        "99.9% Uptime Monitoring",
        "Monthly AMC Retainers",
      ]}
      idealFor="Businesses running live websites, billing portals, e-commerce stores, or SaaS apps that cannot afford downtime."
      deliverable="Hardened cloud deployment, monitoring alerts, backup verification, and priority engineering response."
      ctaTitle="Need reliable support for your live systems?"
      ctaText="Stop worrying about broken updates, slow servers, or downtime. Let our engineers maintain and optimize your stack."
      sections={[
        {
          title: "Zero-Downtime Deploys",
          body: "Automated Git CI/CD pipelines and staging environments so updates ship safely without breaking live users.",
        },
        {
          title: "Backups & Recovery",
          body: "Scheduled database and asset snapshots with tested recovery procedures for peace of mind.",
        },
        {
          title: "Performance & Speed Tuning",
          body: "Ongoing Core Web Vitals checks, image optimization, caching rules, and database indexing.",
        },
        {
          title: "Priority SLA & AMC",
          body: "Dedicated monthly support hours for bug fixes, security patches, and incremental feature updates.",
        },
      ]}
    />
  );
}

