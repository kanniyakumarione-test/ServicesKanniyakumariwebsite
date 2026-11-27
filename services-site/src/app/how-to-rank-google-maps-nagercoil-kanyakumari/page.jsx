import GoogleMapRankKanyakumariPage from "@/pages/GoogleMapRankKanyakumariPage";

export const metadata = {
  title: "How to Rank in Google Maps Top 3 in Nagercoil & Kanyakumari",
  description: "Learn how local shops, clinics, and businesses in Nagercoil rank #1 on Google Maps. Proven local SEO checklist, review strategy, and GMB optimization.",
  alternates: {
    canonical: "/how-to-rank-google-maps-nagercoil-kanyakumari",
  },
  openGraph: {
    title: "How to Rank in Google Maps Top 3 in Nagercoil & Kanyakumari | SOFTGENZ",
    description: "Learn how local shops, clinics, and businesses in Nagercoil rank #1 on Google Maps. Proven local SEO checklist, review strategy, and GMB optimization.",
    url: "https://softgenz.kanniyakumarione.com/how-to-rank-google-maps-nagercoil-kanyakumari",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Rank in Google Maps Top 3 in Nagercoil & Kanyakumari | SOFTGENZ",
    description: "Learn how local shops, clinics, and businesses in Nagercoil rank #1 on Google Maps. Proven local SEO checklist, review strategy, and GMB optimization.",
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "How to Rank in the Google Maps Top 3 in Nagercoil & Kanyakumari",
    "description": "Proven local SEO tactics to help small businesses, clinics, and shops appear in Google's Local 3-Pack in Kanyakumari district.",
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
      "@id": "https://softgenz.kanniyakumarione.com/how-to-rank-google-maps-nagercoil-kanyakumari"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <GoogleMapRankKanyakumariPage />
    </>
  );
}
