"use client";
import Hero from "../components/Hero"
import Technologies from "../components/Technologies"
import Services from "../components/Services"
import WhyChooseUs from "../components/WhyChooseUs"
import CompanyStandards from "../components/CompanyStandards"
import ServiceAreas from "../components/ServiceAreas"
import CaseStudies from "../components/CaseStudies"
import Testimonials from "../components/Testimonials"
import ClientTrustStrip from "../components/ClientTrustStrip"
import ContactSection from "../components/ContactSection"
import SiteLayout from "../components/SiteLayout"

const Divider = () => (
  <div className="mx-auto my-2 h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-amber-500/25 to-transparent pointer-events-none" />
);

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <Divider />
      <Technologies />
      <Divider />
      <ClientTrustStrip />
      <Divider />
      <WhyChooseUs />
      <Divider />
      <Services variant="compact" />
      <Divider />
      <CompanyStandards />
      <Divider />
      <CaseStudies />
      <Divider />
      <Testimonials />
      <Divider />
      <ServiceAreas />
      <Divider />
      <ContactSection />
    </SiteLayout>
  )
}
