import { Inter, Syne, Playfair_Display, Montserrat } from "next/font/google";
import "../index.css";
import LenisProvider from "../components/LenisProvider";
import CustomCursor from "../components/CustomCursor";
import LineSpiral from "../components/LineSpiral";
import WelcomeSplash from "../components/WelcomeSplash";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["italic", "normal"], variable: "--font-playfair" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const viewport = { themeColor: "#07080d" };

export const metadata = {
  metadataBase: new URL('https://softgenz.kanniyakumarione.com'),
  title: {
    default: "Web Design and Digital Services Worldwide | SOFTGENZ",
    template: "%s | SOFTGENZ"
  },
  description: "SOFTGENZ builds custom software, AI automation, high-performance websites, SEO, and digital growth systems for businesses worldwide.",
  applicationName: "SOFTGENZ",
  authors: [{ name: "SOFTGENZ" }],
  generator: 'Next.js',
  keywords: [
    'Web Design Company Nagercoil',
    'Software Developer Kanyakumari',
    'Digital Marketing Agency Nagercoil',
    'SEO Expert Tamil Nadu',
    'Best Web Design India',
    'Custom Software Development',
    'Google Ads Agency Kanyakumari',
    'Meta Ads Expert',
    'Business Automation Services',
    'E-commerce Website Developer Nagercoil',
    'Website Development Company Kanyakumari',
    'Google Business Profile Setup Nagercoil',
    'Billing Software Developer Nagercoil',
    'GST Billing and POS Software',
    'Custom CRM and ERP Development',
    'Inventory Management Software',
    'HR Payroll and Attendance Software'
  ],
  referrer: 'origin-when-cross-origin',
  creator: 'SOFTGENZ',
  publisher: 'SOFTGENZ',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: "Web Design and Digital Services Worldwide | SOFTGENZ",
    description: "Software for the Digital Generation. Explore websites, software, automation, SEO, Google Business setup, Google Ads, and Meta Ads for businesses worldwide.",
    url: "https://softgenz.kanniyakumarione.com/",
    siteName: "SOFTGENZ",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SOFTGENZ web design and digital services for global businesses",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design and Digital Services Worldwide | SOFTGENZ",
    description: "Websites, software, automation, SEO, Google Business support, Google Ads, and Meta Ads for businesses globally.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: '/softgenz.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://softgenz.kanniyakumarione.com/#website",
      "url": "https://softgenz.kanniyakumarione.com/",
      "name": "SOFTGENZ",
      "description": "Custom software, AI automation, high-performance websites, SEO, and digital growth systems for businesses worldwide.",
      "publisher": {
        "@id": "https://softgenz.kanniyakumarione.com/#business"
      },
      "inLanguage": "en"
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://softgenz.kanniyakumarione.com/#business",
      "name": "SOFTGENZ",
      "url": "https://softgenz.kanniyakumarione.com/",
      "image": "https://softgenz.kanniyakumarione.com/og-image.png",
      "logo": "https://softgenz.kanniyakumarione.com/icon.png",
      "description": "Website development, custom software, automation, SEO, Google Business Profile optimization, Google Ads, and Meta Ads for businesses worldwide.",
      "email": "mailto:softgenzservices@gmail.com",
      "telephone": "+91 73588 47752",
      "hasMap": "https://share.google/zY0aCTDFnj7pXJ1Sr",
      "sameAs": [
        "https://share.google/zY0aCTDFnj7pXJ1Sr"
      ],
      "areaServed": ["Worldwide", "India", "United Kingdom", "United States", "Australia", "Canada", "Singapore"],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Nagercoil",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "09:00",
          "closes": "21:00"
        }
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "telephone": "+91 73588 47752",
        "email": "softgenzservices@gmail.com",
        "areaServed": "Worldwide",
        "availableLanguage": ["English", "Tamil"]
      }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${playfair.variable} ${montserrat.variable}`}>
      <head>
        <meta name="google-site-verification" content="ZjbjkFkgwBISuhMoaGCaApgCYvw_pJanlm0lmKUJNIg" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative bg-[#07080d] font-sans text-zinc-100 antialiased selection:bg-[#ea580c] selection:text-white">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-50 overflow-hidden transform-gpu">
          <LineSpiral
            colors={["#fff4e6", "#ffb057", "#ff5a1f"]}
            lines={5}
            layers={3}
            twist={0.8}
            speed={0.85}
            spin={0.18}
            streaks={0.55}
            blur={1.1}
            glow={0.65}
            mouseInteraction={true}
            clickBurst={true}
            warp={0.7}
            opacity={0.42}
            dpr={1}
          />
        </div>
        <WelcomeSplash />
        <CustomCursor />
        <LenisProvider>
          <div className="relative z-10">{children}</div>
        </LenisProvider>
      </body>
    </html>
  );
}
