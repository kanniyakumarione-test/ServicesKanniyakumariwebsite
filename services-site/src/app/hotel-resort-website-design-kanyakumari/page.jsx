import HotelWebsiteKanyakumariPage from "@/pages/HotelWebsiteKanyakumariPage";

export const metadata = {
  title: "Hotel & Resort Website Design in Kanyakumari",
  description: "Get more direct room bookings with commission-free hotel websites in Kanyakumari. Fast loading, WhatsApp booking, and Google Hotel ranking optimization.",
  alternates: {
    canonical: "/hotel-resort-website-design-kanyakumari",
  },
  openGraph: {
    title: "Hotel & Resort Website Design in Kanyakumari | SOFTGENZ",
    description: "Get more direct room bookings with commission-free hotel websites in Kanyakumari. Fast loading, WhatsApp booking, and Google Hotel ranking optimization.",
    url: "https://softgenz.kanniyakumarione.com/hotel-resort-website-design-kanyakumari",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel & Resort Website Design in Kanyakumari | SOFTGENZ",
    description: "Get more direct room bookings with commission-free hotel websites in Kanyakumari. Fast loading, WhatsApp booking, and Google Hotel ranking optimization.",
  },
};

export default function Page() {
  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Hotel & Resort Website Design Kanyakumari",
    "serviceType": "Hospitality Web Development & SEO",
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
      { "@type": "City", "name": "Kanyakumari" },
      { "@type": "AdministrativeArea", "name": "Kanyakumari District" }
    ],
    "description": "Custom hotel and resort websites with commission-free direct room booking, high-res photo galleries, and local Google SEO for Kanyakumari hospitality businesses."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
      />
      <HotelWebsiteKanyakumariPage />
    </>
  );
}
