"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function ClinicWebsiteKanyakumariPage() {
  return (
    <LandingPageLayout
      theme="violet"
      eyebrow="Clinic & Hospital Website Design in Kanyakumari"
      title="Trusted Healthcare Websites for"
      highlight="Doctors & Clinics in Kanyakumari"
      description="Build patient trust and fill your consultation calendar. SOFTGENZ designs clean, HIPAA-compliant, and mobile-friendly websites for doctors, dental clinics, diagnostic labs, and hospitals across Nagercoil and Kanyakumari."
      snapshotTitle="Healthcare Snapshot"
      snapshotItems={[
        { label: "Online Appointments", value: "Direct patient booking via WhatsApp or integrated appointment calendar" },
        { label: "Doctor Profiles", value: "Specialist qualification badges, clinical experience & patient testimonials" },
        { label: "Google Maps / Pack", value: "Optimized for 'best dentist in Nagercoil' and local specialist searches" },
        { label: "Security & Speed", value: "SSL encrypted, fast mobile access, and clean user experience for patients" },
      ]}
      bullets={[
        "1-Click Patient Appointment Booking",
        "Doctor Credentials & Department Pages",
        "Verified Google Reviews Integration",
        "Emergency Call & Direction Buttons",
        "Local Medical SEO & Google Profile",
      ]}
      idealFor="Dentists, pediatricians, eye clinics, dermatologists, diagnostic centres, physiotherapy clinics, and nursing homes in Nagercoil, Thuckalay, and Kanyakumari."
      deliverable="A patient-centric medical website with clinic timings, doctor schedules, treatment detail pages, appointment booking flow, and local Google Maps optimization."
      ctaTitle="Need more patient consultations for your clinic?"
      ctaText="Schedule a consultation with our healthcare web design specialists in Kanyakumari. We will help you present your clinical expertise and attract patients searching in your area."
      sections={[
        {
          title: "Simplified Patient Appointment Scheduling",
          body: "Reduce clinic front-desk load with an intuitive booking system where patients can select their preferred specialist, date, and time slot directly on their phone.",
        },
        {
          title: "Promote Your Specializations & Treatments",
          body: "Patients look up symptoms and treatments before visiting. We build dedicated pages for each procedure and department, establishing authority and answering patient questions.",
        },
        {
          title: "Google Local Healthcare SEO",
          body: "When local residents search for 'pediatrician near me' or 'eye clinic in Nagercoil', your website and Google Business Profile will rank at the top with verified patient reviews.",
        },
        {
          title: "Emergency Quick Action Bar",
          body: "Mobile patients often need immediate help. We include prominent sticky buttons for direct phone calls, emergency WhatsApp contact, and GPS clinic directions.",
        },
      ]}
    />
  );
}
