"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function SoftwareServicesPage() {
  return (
    <LandingPageLayout
      theme="blue"
      eyebrow="Custom Software Services"
      title="Billing, CRM, ERP & Custom"
      highlight="Business Software"
      description="We build custom billing and GST invoicing software, CRM pipelines, ERP systems, POS counters, inventory management, and HR, payroll & attendance dashboards tailored to how your business actually operates."
      snapshotTitle="Software Suite"
      snapshotItems={[
        { label: "Core Business Systems", value: "Billing & GST Invoicing, POS, Inventory, CRM & ERP" },
        { label: "People & Operations", value: "HR, Payroll, Attendance & Staff Management Portals" },
        { label: "Business Outcome", value: "Replace scattered Excel sheets with one fast, cloud-ready system" },
      ]}
      bullets={[
        "Billing & GST Software",
        "CRM Systems",
        "ERP Platforms",
        "POS & Retail Billing",
        "Inventory Management",
        "HR, Payroll & Attendance",
        "Admin Dashboards",
        "Cloud APIs & Portals",
      ]}
      idealFor="Retail shops, clinics, schools, wholesalers, manufacturers, hotels, agencies, and growing enterprises."
      deliverable="A secure, role-based web application with clean dashboards, automated reports, WhatsApp/PDF invoicing, and 100% source code ownership."
      ctaTitle="Need Billing, CRM, ERP or Custom Software?"
      ctaText="We design custom software around your exact workflow, then connect it with your website, WhatsApp alerts, payment gateways, and automated reporting."
      sections={[
        {
          title: "Billing, GST & POS Software",
          body: "Fast GST-ready invoicing, automated tax calculations, thermal/PDF receipts, payment tracking, and barcode-ready POS counters for retail shops, clinics, and service businesses.",
        },
        {
          title: "CRM & Lead Pipelines",
          body: "Track every enquiry, follow-up, quote, and customer interaction in one place with WhatsApp alerts, automated reminders, and team assignment workflows.",
        },
        {
          title: "ERP & Inventory Management",
          body: "Real-time stock tracking, purchase orders, supplier records, multi-branch reporting, and custom operational ERP dashboards built to replace manual Excel logs.",
        },
        {
          title: "HR, Payroll & Attendance",
          body: "Employee records, daily attendance logs, leave approvals, shift tracking, and automated monthly salary slips with role-based admin controls.",
        },
      ]}
    />
  );
}
