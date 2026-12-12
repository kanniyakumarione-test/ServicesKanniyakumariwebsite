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
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": "Website Development in Nagercoil",
        "serviceType": "Web Development & SEO",
        "url": "https://softgenz.kanniyakumarione.com/website-developer-in-nagercoil",
        "provider": {
          "@type": "LocalBusiness",
          "name": "SOFTGENZ",
          "url": "https://softgenz.kanniyakumarione.com/",
          "image": "https://softgenz.kanniyakumarione.com/og-image.png",
          "priceRange": "₹5,000 - ₹35,000+",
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
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://softgenz.kanniyakumarione.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://softgenz.kanniyakumarione.com/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Website Developer in Nagercoil",
            "item": "https://softgenz.kanniyakumarione.com/website-developer-in-nagercoil"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How much does a website developer in Nagercoil charge?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "At SOFTGENZ, starter business websites begin at Rs. 5,000, multi-page growth websites with SEO and WhatsApp integration start at Rs. 15,000, and custom web applications start at Rs. 35,000."
            }
          },
          {
            "@type": "Question",
            "name": "How long does it take to build a business website in Nagercoil?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most single-page and multi-page business websites launch in 7 to 14 days, including mobile optimization, technical SEO setup, and Google Business integration."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide SEO and Google Maps ranking support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Every website includes on-page SEO, Schema.org structured data, fast Core Web Vitals performance, and optional Google Business Profile optimization for Nagercoil and Kanyakumari local search."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <WebsiteDeveloperPage />
    </>
  );
}

