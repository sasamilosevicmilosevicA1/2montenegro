
import { Cormorant_Garamond, Montserrat } from "next/font/google";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

import "./globals.scss";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://2montenegro.com"),

  title: {
    default: "2Montenegro | Discover the Extraordinary",
    template: "%s | 2Montenegro",
  },

  description:
    "Discover Montenegro through bespoke luxury travel, private tours, yacht charters, exclusive experiences and tailor-made journeys.",

  applicationName: "2Montenegro",

  keywords: [
    "Montenegro",
    "Luxury Travel Montenegro",
    "Montenegro DMC",
    "Private Tours Montenegro",
    "Yacht Charter Montenegro",
    "Destination Management",
    "MICE Montenegro",
  ],

  openGraph: {
    title: "2Montenegro | Discover the Extraordinary",
    description:
      "Exceptional destinations. Personalized journeys. Unforgettable experiences.",
    url: "https://2montenegro.com",
    siteName: "2Montenegro",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102638",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${montserrat.variable}`}
      >
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
