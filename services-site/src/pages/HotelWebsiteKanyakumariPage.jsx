"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function HotelWebsiteKanyakumariPage() {
  return (
    <LandingPageLayout
      theme="emerald"
      eyebrow="Hotel & Resort Website Design in Kanyakumari"
      title="Direct Booking Websites for"
      highlight="Hotels & Resorts in Kanyakumari"
      description="Stop losing 18% to 25% of every booking to OTAs like MakeMyTrip and Booking.com. SOFTGENZ builds lightning-fast hotel websites with direct room booking engines, WhatsApp reservation inquiry, and Google Hotel Center integration."
      snapshotTitle="Hospitality Snapshot"
      snapshotItems={[
        { label: "Direct Bookings", value: "Save commission by accepting bookings directly with Razorpay / UPI" },
        { label: "Turnaround Time", value: "Complete room showcase, gallery, and booking flow ready in 5-7 days" },
        { label: "Target Audience", value: "Tourists visiting Kanyakumari from Kerala, Bangalore, North India & Abroad" },
        { label: "Google Visibility", value: "Optimized for 'hotels near Kanyakumari beach' and 'sunrise view rooms'" },
      ]}
      bullets={[
        "Zero-Commission Direct Booking",
        "Instant WhatsApp Inquiry Integration",
        "High-Speed Photo & Video Galleries",
        "Google Business & Maps SEO",
        "Mobile-First Guest Experience",
      ]}
      idealFor="Beach resorts, budget hotels, premium luxury stays, seaside homestays, and travel lodge operators in Kanyakumari, Kovalam, and surrounding coastal belts."
      deliverable="A modern hotel website designed to showcase ocean views, room amenities, tariff packages, and customer reviews, coupled with a seamless direct payment and booking confirmation system."
      ctaTitle="Want more direct room bookings this tourist season?"
      ctaText="Let us build a stunning website that showcases your property, highlights your guest reviews, and lets tourists book rooms directly without paying middleman fees."
      sections={[
        {
          title: "Commission-Free Booking Engine",
          body: "Keep 100% of your room revenue. We set up easy direct booking workflows with automatic room availability displays and instant UPI/card payment processing.",
        },
        {
          title: "Capture Kanyakumari Tourist Searches",
          body: "Over 80% of travelers search for hotel rooms on their phones before arriving. We optimize your website speed, local schema, and Google Maps listing so tourists find you first.",
        },
        {
          title: "Visual-First Ocean & Room Showcase",
          body: "High-resolution photo galleries and video tour embeds optimized to load in milliseconds without lagging on mobile 4G networks.",
        },
        {
          title: "WhatsApp Quick Inquiry for Groups",
          body: "Tourists traveling in families or tour groups love quick answers. With 1-click WhatsApp chat, front-desk staff can close group bookings in minutes.",
        },
      ]}
    />
  );
}
