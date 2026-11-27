import DigitalMarketingNagercoilPage from "@/pages/DigitalMarketingNagercoilPage";

export const metadata = {
  title: "Digital Marketing Agency in Nagercoil & Kanyakumari",
  description: "Drive targeted local leads, calls, and WhatsApp enquiries with SOFTGENZ, the top digital marketing agency in Nagercoil. Google Ads, Meta Ads, and Local SEO.",
  alternates: {
    canonical: "/digital-marketing-agency-nagercoil",
  },
  openGraph: {
    title: "Digital Marketing Agency in Nagercoil & Kanyakumari | SOFTGENZ",
    description: "Drive targeted local leads, calls, and WhatsApp enquiries with SOFTGENZ, the top digital marketing agency in Nagercoil. Google Ads, Meta Ads, and Local SEO.",
    url: "https://softgenz.kanniyakumarione.com/digital-marketing-agency-nagercoil",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Nagercoil & Kanyakumari | SOFTGENZ",
    description: "Drive targeted local leads, calls, and WhatsApp enquiries with SOFTGENZ, the top digital marketing agency in Nagercoil. Google Ads, Meta Ads, and Local SEO.",
  },
};

export default function Page() {
  const marketingSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Digital Marketing Services in Nagercoil",
    "serviceType": "Digital Marketing & Performance Ads",
    "provider": {
      "@type": "LocalBusiness",
      "name": "SOFTGENZ",
      "telephone": "+91 73588 47752",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Nagercoil",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN"
      }
    },
    "areaServed": [
      { "@type": "City", "name": "Nagercoil" },
      { "@type": "AdministrativeArea", "name": "Kanyakumari" }
    ],
    "description": "Results-driven digital marketing agency in Nagercoil specializing in Google Search Ads, Instagram Lead Generation, and Local SEO."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(marketingSchema) }}
      />
      <DigitalMarketingNagercoilPage />
    </>
  );
}
