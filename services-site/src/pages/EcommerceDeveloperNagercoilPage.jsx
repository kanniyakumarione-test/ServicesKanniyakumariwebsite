"use client";
import LandingPageLayout from "../components/LandingPageLayout";

export default function EcommerceDeveloperNagercoilPage() {
  return (
    <LandingPageLayout
      theme="cyan"
      eyebrow="E-Commerce Website Developer Nagercoil"
      title="High-Converting Online Stores for"
      highlight="Retail & Brands in Nagercoil"
      description="Turn your offline shop into an online revenue engine. SOFTGENZ builds fast, secure e-commerce websites with Indian payment gateway integration (Razorpay, UPI, PhonePe, Cards), automated invoice generation, and courier tracking."
      snapshotTitle="E-Commerce Snapshot"
      snapshotItems={[
        { label: "Payment Gateways", value: "Razorpay, Cashfree, UPI (GPay, PhonePe, Paytm), and Cash on Delivery (COD)" },
        { label: "Shipping Integration", value: "Shiprocket, India Post, or local delivery radius logistics" },
        { label: "Inventory & Billing", value: "Real-time stock management, GST invoice generation & WhatsApp order alerts" },
        { label: "Tech Stack", value: "Next.js, Shopify, or WooCommerce tailored to your scale and budget" },
      ]}
      bullets={[
        "Instant UPI & Cards Checkout",
        "Automated WhatsApp Order Alerts",
        "Mobile-First Shopping Cart",
        "Zero Transaction Platform Fees (Custom Stack)",
        "SEO-Optimized Product Pages",
      ]}
      idealFor="Clothing boutiques, jewellery brands, spices & tea merchants, organic food sellers, electronics shops, and local manufacturers in Nagercoil and Kanyakumari looking to sell across India."
      deliverable="A complete e-commerce store with product catalog, cart, checkout, payment gateway approval, shipping configuration, and an easy admin panel to manage orders and stock."
      ctaTitle="Ready to sell your products online across India?"
      ctaText="Book a consultation with our e-commerce developers in Nagercoil. We will set up your product catalog, payment system, and launch your store in record time."
      sections={[
        {
          title: "Frictionless UPI & Card Checkout",
          body: "Over 80% of online shoppers in India prefer 1-click UPI payments. We ensure a silky-smooth checkout experience that reduces abandoned carts and boosts completed orders.",
        },
        {
          title: "Automated WhatsApp Order Updates",
          body: "Keep your customers excited and informed with automatic WhatsApp notifications for order confirmations, dispatch updates, and tracking links.",
        },
        {
          title: "Easy Admin Dashboard for Store Owners",
          body: "Manage your inventory from your phone or laptop. Add new products, update prices, manage discounts, and download GST reports with zero coding required.",
        },
        {
          title: "Google Shopping & Product SEO",
          body: "We structure your product pages with Google Product Schema, so your products appear directly in Google Shopping and search results when people search for your items.",
        },
      ]}
    />
  );
}
