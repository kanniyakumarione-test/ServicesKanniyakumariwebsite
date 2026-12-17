import SeoServicesPage from "@/pages/SeoServicesPage";

export const metadata = {
  title: "Technical & Local SEO Services",
  description:
    "Rank higher on Google with technical SEO, Core Web Vitals optimization, Schema.org structured data, and local search growth strategies.",
  alternates: { canonical: "/seo-services" },
  openGraph: {
    title: "Technical & Local SEO Services | SOFTGENZ",
    description:
      "Technical SEO, Schema.org structured data, and local search optimization for higher rankings.",
    url: "https://softgenz.kanniyakumarione.com/seo-services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical & Local SEO Services | SOFTGENZ",
    description:
      "Technical SEO, Schema.org structured data, and local search optimization for higher rankings.",
  },
};

export default function Page() {
  return <SeoServicesPage />;
}

