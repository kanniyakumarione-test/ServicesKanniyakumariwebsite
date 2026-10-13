"use client";
import LandingPageLayout from "../components/LandingPageLayout"

export default function WebsiteDeveloperPage() {
  return (
    <LandingPageLayout
      theme="blue"
      eyebrow="Website Developer in Nagercoil & Kanyakumari"
      title="High-Converting Websites for"
      highlight="Businesses in Nagercoil"
      description="SOFTGENZ designs and builds modern, ultra-fast business websites for brands across Nagercoil and Kanyakumari. Get higher local Google rankings, professional credibility, and direct enquiries through WhatsApp and phone calls."
      snapshotTitle="Service Snapshot"
      snapshotItems={[
        { label: "Typical Turnaround", value: "3 to 7 working days with full domain & hosting setup" },
        { label: "Primary Focus", value: "Speed, mobile design, WhatsApp lead capture & Google ranking" },
        { label: "Price Range", value: "Starts from Rs 5,000 for verified high-performance starter sites" },
        { label: "Local Targeting", value: "Nagercoil, Marthandam, Thuckalay, Kanyakumari & nearby areas" },
      ]}
      bullets={[
        "Mobile-First Responsive",
        "Local SEO & Google Maps Ready",
        "1-Click WhatsApp Lead Capture",
        "Fast Page Speed (90+ Score)",
        "Zero Technical Hassle",
      ]}
      idealFor="Restaurants, retail shops, doctors, dentists, boutique hotels, real estate consultants, tuition centres, and local service providers in Kanyakumari district looking for steady online leads."
      deliverable="A turnkey, professionally built website hosted on lightning-fast global cloud servers, configured with Google Search Console, Google Business link, and direct customer inquiry channels."
      ctaTitle="Ready to attract more clients in Nagercoil?"
      ctaText="Talk with our web development team today. We analyze your competitors in Kanyakumari, craft a custom layout, and get you online in days."
      sections={[
        {
          title: "Custom Design Built for Conversion",
          body: "We avoid generic, slow-loading templates. Every layout is crafted for thumb-friendly mobile navigation, distinct brand identity, and clear call-to-actions that drive WhatsApp chats and bookings.",
        },
        {
          title: "Engineered for Google Local SEO",
          body: "When local customers search for 'best dentist in Nagercoil' or 'catering services Kanyakumari', your website will be ready with proper schema, meta tags, and high-speed core web vitals.",
        },
        {
          title: "All-in-One Launch Package",
          body: "From custom domain registration (.com, .in) to SSL security certificates, lightning CDN hosting, business emails, and Google verification, we take care of the entire setup from day one.",
        },
        {
          title: "Dedicated Local Support",
          body: "No automated ticket queues. You get direct support via WhatsApp and phone call for any menu changes, price updates, new photos, or website expansion as your business grows.",
        },
      ]}
    />
  )
}
