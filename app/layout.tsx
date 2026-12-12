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
  title: "Yovela International Christian School",
  icons: { icon: "/yovela-logo.svg" },
  description:
    "Rooted in faith. Ready for life. Discover a Christ-centred education at Yovela International Christian School in Kampala, Uganda.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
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
