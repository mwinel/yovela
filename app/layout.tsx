import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import SiteHeader from "../components/ui/site-header";
import SiteFooter from "../components/ui/site-footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yovela.ac.ug"),
  title: {
    default: "Yovela International Christian School",
    template: "%s",
  },
  description:
    "Rooted in faith. Ready for life. Discover a Christ-centred education at Yovela International Christian School in Kampala, Uganda.",
  applicationName: "Yovela International Christian School",
  keywords: [
    "Yovela International Christian School",
    "Christian school Kampala",
    "international school Uganda",
    "school admissions Kampala",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/",
    siteName: "Yovela International Christian School",
    title: "Yovela International Christian School",
    description:
      "Rooted in faith. Ready for life. Discover a Christ-centred education in Kampala, Uganda.",
    images: [
      {
        url: "/hero/placeholder.jpg",
        width: 1200,
        height: 630,
        alt: "Yovela International Christian School",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yovela International Christian School",
    description:
      "Rooted in faith. Ready for life. Discover Yovela in Kampala, Uganda.",
    images: ["/hero/placeholder.jpg"],
  },
  icons: { icon: "/yovela-logo.svg" },
};

const schoolStructuredData = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Yovela International Christian School",
  url: "https://yovela.ac.ug",
  logo: "https://yovela.ac.ug/yovela-logo.svg",
  image: "https://yovela.ac.ug/hero/placeholder.jpg",
  description:
    "A Christ-centred international school in Kampala, Uganda, helping children grow in faith, character, and learning.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Plot 1064, Block 184 Nsasa, Kira Municipality, Wakiso District",
    addressLocality: "Kampala",
    addressCountry: "UG",
  },
  email: "support@yovela.ac.ug",
  telephone: "+256394513776",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schoolStructuredData),
          }}
        />
      </head>
      <body id="page-top" className="min-h-full">
        <div className="site-frame">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
