"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function SaasMvpPage() {
  return (
    <LandingPageLayout
      eyebrow="SaaS & MVP Engineering"
      title="Scalable SaaS Products &"
      highlight="Rapid Startup MVPs"
      description="Turn your product idea into a production-ready multi-tenant SaaS application with authentication, subscription billing, role-based dashboards, and clean cloud architecture."
      heroImage="/images/site/services-web.jpg"
      snapshotTitle="SaaS Snapshot"
      snapshotItems={[
        { label: "Architecture", value: "Multi-tenant Next.js / Node / PostgreSQL cloud stack" },
        { label: "Monetization", value: "Stripe, Razorpay subscriptions, trials & tiered plans" },
        { label: "Time to Market", value: "Focused MVP launch in 3 to 6 weeks" },
      ]}
      bullets={[
        "Multi-Tenant Architecture",
        "Subscription & Billing",
        "Auth, Teams & RBAC",
        "Analytics Dashboards",
      ]}
      idealFor="Founders launching B2B/B2C SaaS products and companies turning internal software into commercial products."
      deliverable="Live cloud SaaS product, admin console, billing webhooks, documentation, and 100% IP transfer."
      ctaTitle="Building a SaaS product or MVP?"
      ctaText="Ship a fast, reliable v1 that early customers can actually pay for, without over-engineering."
      sections={[
        {
          title: "MVP Scoping & Blueprint",
          body: "Prioritize the core features needed to validate users and close paying customers quickly.",
        },
        {
          title: "Multi-Tenant Security",
          body: "Isolated organization workspaces, role permissions, audit logs, and secure authentication.",
        },
        {
          title: "Subscription Billing",
          body: "Automated Stripe or Razorpay plans, invoices, upgrades, and webhook-driven entitlements.",
        },
        {
          title: "Scale-Ready Foundation",
          body: "Clean modular codebase ready for rapid post-launch feature iteration and team handoff.",
        },
      ]}
    />
  );
}

