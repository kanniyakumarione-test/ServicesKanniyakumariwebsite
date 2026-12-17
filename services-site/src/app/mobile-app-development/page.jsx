import MobileAppPage from "@/pages/MobileAppPage";

export const metadata = {
  title: "Mobile App Development Services",
  description:
    "Android, iOS, and cross-platform mobile app development using React Native and Flutter with cloud APIs, payments, and store launch support.",
  alternates: { canonical: "/mobile-app-development" },
  openGraph: {
    title: "Mobile App Development Services | SOFTGENZ",
    description:
      "Android, iOS, and cross-platform mobile app development using React Native and Flutter.",
    url: "https://softgenz.kanniyakumarione.com/mobile-app-development",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Development Services | SOFTGENZ",
    description:
      "Android, iOS, and cross-platform mobile app development using React Native and Flutter.",
  },
};

export default function Page() {
  return <MobileAppPage />;
}

