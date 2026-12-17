import ApiIntegrationPage from "@/pages/ApiIntegrationPage";

export const metadata = {
  title: "API Development & Integration Services",
  description:
    "Custom REST and GraphQL APIs, WhatsApp Business Cloud API, Razorpay/Stripe payment webhooks, and CRM/ERP data synchronization.",
  alternates: { canonical: "/api-integration-services" },
  openGraph: {
    title: "API Development & Integration Services | SOFTGENZ",
    description:
      "Connect websites, billing software, CRM, WhatsApp API, and payment gateways seamlessly.",
    url: "https://softgenz.kanniyakumarione.com/api-integration-services",
  },
  twitter: {
    card: "summary_large_image",
    title: "API Development & Integration Services | SOFTGENZ",
    description:
      "Connect websites, billing software, CRM, WhatsApp API, and payment gateways seamlessly.",
  },
};

export default function Page() {
  return <ApiIntegrationPage />;
}

