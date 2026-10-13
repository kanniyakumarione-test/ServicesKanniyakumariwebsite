"use client";
import LandingPageLayout from "../components/LandingPageLayout"

export default function DigitalMarketingNagercoilPage() {
  return (
    <LandingPageLayout
      theme="amber"
      eyebrow="Digital Marketing Agency Nagercoil"
      title="Attract More Customers with"
      highlight="Data-Driven Digital Marketing"
      description="SOFTGENZ helps brands across Nagercoil and Kanyakumari generate more calls, walk-in visits, and verified leads using Google Ads, Meta Ads (Instagram & Facebook), and Local SEO."
      snapshotTitle="Agency Snapshot"
      snapshotItems={[
        { label: "Core Channels", value: "Google Ads, Instagram & Facebook Ads, Local SEO, WhatsApp Automation" },
        { label: "Goal", value: "Immediate customer calls, store visits, and daily WhatsApp enquiries" },
        { label: "Reporting", value: "Transparent weekly reports with transparent cost per lead metrics" },
        { label: "Target Region", value: "Nagercoil, Kanyakumari, Marthandam, Tirunelveli & Global" },
      ]}
      bullets={[
        "Targeted Google Search Ads",
        "High-ROI Instagram Reels Ads",
        "Google Maps (GMB) Top 3 Ranking",
        "Instant Lead Notification via WhatsApp",
        "Transparent Ad Spend & ROI",
      ]}
      idealFor="Jewellery stores, clothing boutiques, clinics, wedding planners, real estate builders, tuition centres, and local service businesses ready to scale beyond word-of-mouth."
      deliverable="A complete customer-acquisition machine: ad creative design, ad copy in English & Tamil, audience targeting, landing pages, and lead tracking."
      ctaTitle="Stop wasting money on boosted posts with zero return"
      ctaText="Let our performance marketing team run proven campaigns that turn local searchers into paying clients."
      sections={[
        {
          title: "Hyper-Local Lead Generation",
          body: "We target customers within 5km to 30km of your shop or clinic who are actively searching for your services right now.",
        },
        {
          title: "Google Ads (High Buyer Intent)",
          body: "Appear right at the top of Google the moment someone searches for urgent services like emergency clinics, caterers, or repair services.",
        },
        {
          title: "Instagram & Meta Ads (Creative Branding)",
          body: "Scroll-stopping video creatives and carousel campaigns designed to build massive local brand recall and drive direct WhatsApp DMs.",
        },
        {
          title: "End-to-End Tracking & Retargeting",
          body: "We set up Meta Pixels and Google conversion tracking so you never waste budget on users who already converted, while bringing back warm prospects.",
        },
      ]}
    />
  )
}
