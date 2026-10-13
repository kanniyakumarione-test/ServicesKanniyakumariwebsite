import EcommerceDeveloperNagercoilPage from "@/pages/EcommerceDeveloperNagercoilPage";

export const metadata = {
  title: "Top E-Commerce Website Developer in Nagercoil | SOFTGENZ",
  description: "Launch your online store with Nagercoil's leading e-commerce website developers. Razorpay UPI payments, mobile shopping cart, inventory dashboard & WhatsApp order alerts.",
  alternates: {
    canonical: "/ecommerce-website-developer-nagercoil",
  },
  openGraph: {
    title: "Top E-Commerce Website Developer in Nagercoil | SOFTGENZ",
    description: "Launch your online shop in Nagercoil. Seamless UPI payments, WhatsApp order tracking, and high-conversion design.",
    url: "https://softgenz.kanniyakumarione.com/ecommerce-website-developer-nagercoil",
  },
};

export default function Page() {
  const ecommerceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "E-Commerce Website Development Nagercoil",
    "serviceType": "E-Commerce Web Design & Payment Gateway Integration",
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
    "description": "High-speed online shopping store development with Razorpay/UPI gateway, automated WhatsApp order alerts, and mobile-optimized checkouts in Nagercoil."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ecommerceSchema) }}
      />
      <EcommerceDeveloperNagercoilPage />
    </>
  );
}
