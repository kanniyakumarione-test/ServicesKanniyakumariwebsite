import CloudDevopsPage from "@/pages/CloudDevopsPage";

export const metadata = {
  title: "Cloud Infrastructure, DevOps & AMC Maintenance",
  description:
    "Managed AWS and Vercel cloud hosting, automated daily backups, CI/CD pipelines, 99.9% uptime monitoring, and monthly SLA maintenance.",
  alternates: { canonical: "/cloud-devops-maintenance" },
  openGraph: {
    title: "Cloud Infrastructure, DevOps & AMC Maintenance | SOFTGENZ",
    description:
      "Keep websites and software fast, secure, and online with managed cloud hosting and SLA support.",
    url: "https://softgenz.kanniyakumarione.com/cloud-devops-maintenance",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloud Infrastructure, DevOps & AMC Maintenance | SOFTGENZ",
    description:
      "Keep websites and software fast, secure, and online with managed cloud hosting and SLA support.",
  },
};

export default function Page() {
  return <CloudDevopsPage />;
}

