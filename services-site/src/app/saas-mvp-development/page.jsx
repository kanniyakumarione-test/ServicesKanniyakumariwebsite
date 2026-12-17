import SaasMvpPage from "@/pages/SaasMvpPage";

export const metadata = {
  title: "SaaS Product & MVP Development",
  description:
    "Build scalable multi-tenant SaaS products and startup MVPs with subscription billing, role-based dashboards, and modern cloud architecture.",
  alternates: { canonical: "/saas-mvp-development" },
  openGraph: {
    title: "SaaS Product & MVP Development | SOFTGENZ",
    description:
      "Scalable multi-tenant SaaS products and rapid startup MVPs engineered for launch.",
    url: "https://softgenz.kanniyakumarione.com/saas-mvp-development",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Product & MVP Development | SOFTGENZ",
    description:
      "Scalable multi-tenant SaaS products and rapid startup MVPs engineered for launch.",
  },
};

export default function Page() {
  return <SaasMvpPage />;
}

