export const metadata = {
  title: {
    absolute: "Web Design and Digital Services Worldwide | SOFTGENZ",
  },
  description:
    "Software for the Digital Generation. SOFTGENZ helps businesses worldwide with websites, custom software, automation, SEO, Google Business optimization, Google Ads, and Meta Ads.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Web Design and Digital Services Worldwide | SOFTGENZ",
    description:
      "Software for the Digital Generation. Explore websites, software, automation, SEO, Google Business setup, Google Ads, and Meta Ads for businesses worldwide.",
    url: "https://softgenz.kanniyakumarione.com/",
    siteName: "SOFTGENZ",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SOFTGENZ web design and digital services for global businesses",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design and Digital Services Worldwide | SOFTGENZ",
    description:
      "Websites, software, automation, SEO, Google Business support, Google Ads, and Meta Ads for businesses globally.",
    images: ["/og-image.png"],
  },
};

import HomePage from "@/pages/HomePage";

export default function Page() {
  return <HomePage />;
}
