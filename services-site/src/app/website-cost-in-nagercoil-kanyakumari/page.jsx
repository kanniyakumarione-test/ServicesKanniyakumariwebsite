import WebsiteCostKanyakumariPage from "@/pages/WebsiteCostKanyakumariPage";

export const metadata = {
  title: "Website Cost in Nagercoil & Kanyakumari (2026 Price Guide)",
  description: "How much does a business website cost in Nagercoil and Kanyakumari? Real pricing from ₹5,000 for shops, clinics, hotels, and e-commerce stores.",
  alternates: {
    canonical: "/website-cost-in-nagercoil-kanyakumari",
  },
  openGraph: {
    title: "Website Cost in Nagercoil & Kanyakumari (2026 Price Guide) | SOFTGENZ",
    description: "How much does a business website cost in Nagercoil and Kanyakumari? Real pricing from ₹5,000 for shops, clinics, hotels, and e-commerce stores.",
    url: "https://softgenz.kanniyakumarione.com/website-cost-in-nagercoil-kanyakumari",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Cost in Nagercoil & Kanyakumari (2026 Price Guide) | SOFTGENZ",
    description: "How much does a business website cost in Nagercoil and Kanyakumari? Real pricing from ₹5,000 for shops, clinics, hotels, and e-commerce stores.",
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "How Much Does a Business Website Cost in Nagercoil & Kanyakumari?",
    "description": "Complete breakdown of real web design costs in 2026 for small shops, clinics, resorts, and ecommerce businesses in Kanyakumari district.",
    "datePublished": "2026-10-13T00:00:00.000Z",
    "dateModified": "2026-10-13T00:00:00.000Z",
    "author": {
      "@type": "Organization",
      "name": "SOFTGENZ",
      "url": "https://softgenz.kanniyakumarione.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "SOFTGENZ",
      "logo": {
        "@type": "ImageObject",
        "url": "https://softgenz.kanniyakumarione.com/apple-touch-icon.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://softgenz.kanniyakumarione.com/website-cost-in-nagercoil-kanyakumari"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <WebsiteCostKanyakumariPage />
    </>
  );
}
