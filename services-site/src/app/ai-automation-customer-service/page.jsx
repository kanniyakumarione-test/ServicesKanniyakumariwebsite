import AiAutomationPage from "@/pages/AiAutomationPage";

export const metadata = {
  title: "How AI Automations Can Save Your Business Thousands of Hours",
  description: "Discover how AI chatbots, automated invoicing, and predictive analytics can streamline operations for small businesses in Nagercoil and worldwide.",
  alternates: {
    canonical: "/ai-automation-customer-service",
  },
  openGraph: {
    title: "How AI Automations Can Save Your Business Thousands of Hours | SOFTGENZ",
    description: "Discover how AI chatbots, automated invoicing, and predictive analytics can streamline operations for small businesses in Nagercoil and worldwide.",
    url: "https://softgenz.kanniyakumarione.com/ai-automation-customer-service",
  },
  twitter: {
    card: "summary_large_image",
    title: "How AI Automations Can Save Your Business Thousands of Hours | SOFTGENZ",
    description: "Discover how AI chatbots, automated invoicing, and predictive analytics can streamline operations for small businesses in Nagercoil and worldwide.",
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "How AI Automations Can Save Your Business Thousands of Hours",
    "description": "Discover how AI chatbots, automated invoicing, and predictive analytics can streamline operations for small businesses in Nagercoil.",
    "datePublished": "2026-08-10T00:00:00.000Z",
    "dateModified": "2026-08-10T00:00:00.000Z",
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
      "@id": "https://softgenz.kanniyakumarione.com/ai-automation-customer-service"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <AiAutomationPage />
    </>
  );
}

