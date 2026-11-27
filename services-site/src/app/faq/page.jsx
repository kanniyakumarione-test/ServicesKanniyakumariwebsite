import FaqPage from "@/pages/FaqPage";
import { faqsData as faqs } from "@/data/faqsData";

export const metadata = {
  title: "Frequently Asked Questions — Web & Digital Services",
  description: "Find clear answers about website design pricing (from Rs 5,000), development timelines, SEO, domain hosting, and ongoing technical support.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions — Web & Digital Services | SOFTGENZ",
    description: "Find clear answers about website design pricing (from Rs 5,000), development timelines, SEO, domain hosting, and ongoing technical support.",
    url: "https://softgenz.kanniyakumarione.com/faq",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions — Web & Digital Services | SOFTGENZ",
    description: "Find clear answers about website design pricing (from Rs 5,000), development timelines, SEO, domain hosting, and ongoing technical support.",
  },
};

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FaqPage />
    </>
  );
}

