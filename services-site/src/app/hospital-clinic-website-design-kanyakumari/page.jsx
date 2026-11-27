import ClinicWebsiteKanyakumariPage from "@/pages/ClinicWebsiteKanyakumariPage";

export const metadata = {
  title: "Clinic & Hospital Website Design in Kanyakumari",
  description: "Professional website design for doctors, dental clinics, and hospitals in Nagercoil & Kanyakumari. Online appointment booking, doctor profiles, and local medical SEO.",
  alternates: {
    canonical: "/hospital-clinic-website-design-kanyakumari",
  },
  openGraph: {
    title: "Clinic & Hospital Website Design in Kanyakumari | SOFTGENZ",
    description: "Professional website design for doctors, dental clinics, and hospitals in Nagercoil & Kanyakumari. Online appointment booking, doctor profiles, and local medical SEO.",
    url: "https://softgenz.kanniyakumarione.com/hospital-clinic-website-design-kanyakumari",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clinic & Hospital Website Design in Kanyakumari | SOFTGENZ",
    description: "Professional website design for doctors, dental clinics, and hospitals in Nagercoil & Kanyakumari. Online appointment booking, doctor profiles, and local medical SEO.",
  },
};

export default function Page() {
  const medicalSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Clinic & Hospital Website Design Kanyakumari",
    "serviceType": "Healthcare Web Development & Local Medical SEO",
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
    "description": "Patient-centric medical website design with appointment booking, doctor profile pages, and Google local SEO for healthcare providers in Kanyakumari."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }}
      />
      <ClinicWebsiteKanyakumariPage />
    </>
  );
}
