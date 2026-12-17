"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function MobileAppPage() {
  return (
    <LandingPageLayout
      eyebrow="Mobile App Development"
      title="Android, iOS & Cross-Platform"
      highlight="Mobile Applications"
      description="We engineer fast, reliable mobile apps for Android and iOS using React Native, Flutter, and modern cloud backends - built for customer booking, delivery, retail, and internal field teams."
      heroImage="/images/site/services-web.jpg"
      snapshotTitle="Mobile Snapshot"
      snapshotItems={[
        { label: "Platforms", value: "Android (Play Store), iOS (App Store) & Cross-Platform" },
        { label: "Tech Stack", value: "React Native, Flutter, Push Notifications & Offline Sync" },
        { label: "Business Outcome", value: "Direct customer retention and mobile-first operational control" },
      ]}
      bullets={[
        "React Native & Flutter",
        "Play Store & App Store Launch",
        "Push Notifications & OTP",
        "UPI & Payment Gateways",
      ]}
      idealFor="Retail chains, delivery/logistics operators, clinics, gyms, edtech platforms, and service businesses."
      deliverable="Production Android/iOS builds, backend APIs, store publishing support, and full source code ownership."
      ctaTitle="Ready to launch your mobile app?"
      ctaText="We handle UI/UX, mobile engineering, cloud APIs, and store submission so your app launches smoothly."
      sections={[
        {
          title: "Customer & Booking Apps",
          body: "Branded mobile apps for appointments, ordering, loyalty rewards, and real-time order tracking.",
        },
        {
          title: "Staff & Field Ops Apps",
          body: "Offline-capable mobile apps for attendance, dispatch, billing, and live supervisor reporting.",
        },
        {
          title: "Payments & Notifications",
          body: "Razorpay/UPI/Stripe checkout, WhatsApp triggers, and Firebase push notifications built in.",
        },
        {
          title: "Store Release & SLA",
          body: "End-to-end Google Play Console & Apple App Store compliance, updates, and crash monitoring.",
        },
      ]}
    />
  );
}

