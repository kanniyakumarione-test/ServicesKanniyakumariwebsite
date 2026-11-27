import WebsiteDeveloperPage from "@/pages/WebsiteDeveloperPage";

export const metadata = {
  title: "Best Website Developer in Nagercoil & Kanyakumari",
  description: "Looking for a top website developer in Nagercoil? SOFTGENZ crafts SEO-optimized, ultra-fast business websites and web apps that convert visitors into paying clients.",
  alternates: {
    canonical: "/website-developer-in-nagercoil",
  },
  openGraph: {
    title: "Best Website Developer in Nagercoil & Kanyakumari | SOFTGENZ",
    description: "Looking for a top website developer in Nagercoil? SOFTGENZ crafts SEO-optimized, ultra-fast business websites and web apps that convert visitors into paying clients.",
    url: "https://softgenz.kanniyakumarione.com/website-developer-in-nagercoil",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Website Developer in Nagercoil & Kanyakumari | SOFTGENZ",
    description: "Looking for a top website developer in Nagercoil? SOFTGENZ crafts SEO-optimized, ultra-fast business websites and web apps that convert visitors into paying clients.",
  },
};

export default function Page() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Website Development in Nagercoil",
    "serviceType": "Web Development & SEO",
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
    "description": "Professional web development, mobile-friendly design, and local SEO services for businesses across Nagercoil and Kanyakumari."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <WebsiteDeveloperPage />
    </>
  );
}

