"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function ApiIntegrationPage() {
  return (
    <LandingPageLayout
      eyebrow="API & Integrations"
      title="Custom APIs & Connected"
      highlight="Business Integrations"
      description="Connect your website, billing software, CRM, WhatsApp Business Cloud API, payment gateways, and third-party tools into one reliable real-time pipeline."
      heroImage="/images/site/services-ai.jpg"
      snapshotTitle="Integration Snapshot"
      snapshotItems={[
        { label: "Protocols", value: "REST, GraphQL, Webhooks, OAuth2 & Scheduled Sync" },
        { label: "Common Bridges", value: "WhatsApp Cloud API, Razorpay, Stripe, Zoho, Tally & Sheets" },
        { label: "Business Outcome", value: "Zero manual copy-pasting across disconnected tools" },
      ]}
      bullets={[
        "REST & GraphQL APIs",
        "WhatsApp Cloud API",
        "Payment Webhooks",
        "CRM & ERP Sync",
      ]}
      idealFor="Businesses juggling multiple disconnected apps, spreadsheets, payment links, and manual WhatsApp updates."
      deliverable="Documented, error-monitored API endpoints and automated sync pipelines with retry handling."
      ctaTitle="Need your systems to talk to each other?"
      ctaText="We build secure API bridges and webhook pipelines so data flows automatically between your tools."
      sections={[
        {
          title: "Custom Backend APIs",
          body: "High-speed, authenticated REST and GraphQL endpoints tailored for web, mobile, and partner apps.",
        },
        {
          title: "Payment & Invoice Sync",
          body: "Instant Razorpay/Stripe payment verification linked directly to receipts, orders, and dashboards.",
        },
        {
          title: "WhatsApp & Email Triggers",
          body: "Automated booking confirmations, OTPs, lead alerts, and PDF invoices sent the moment an action occurs.",
        },
        {
          title: "CRM & Legacy Bridges",
          body: "Reliable two-way data synchronization between modern web portals, CRMs, and existing spreadsheets.",
        },
      ]}
    />
  );
}

