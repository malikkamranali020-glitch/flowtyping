import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";

import HeaderTop from "@/components/Header/HeaderTop";
import Header from "@/components/Header/Header";
import BackToTopButton from "@/components/BackToTop";
import Footer from "@/components/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://typingspeedcheck.com"),
  title: {
    default: "Typing Speed Test — Check Your WPM Online Free | TypingSpeedCheck",
    template: "%s | TypingSpeedCheck",
  },
  description:
    "Take a free typing speed test online and check your WPM in seconds. Practice typing, improve typing speed, and track your accuracy with our WPM test online at TypingSpeedCheck.com.",
  keywords: [
    "typing speed test",
    "check typing speed",
    "WPM test online",
    "typing practice free",
    "improve typing speed",
    "words per minute test",
    "free typing test",
    "online typing test",
    "typingspeedcheck",
  ],
  authors: [{ name: "TypingSpeedCheck", url: "https://typingspeedcheck.com" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://typingspeedcheck.com" },
  openGraph: {
    type: "website",
    url: "https://typingspeedcheck.com",
    siteName: "TypingSpeedCheck",
    title: "Typing Speed Test — Check Your WPM Online Free",
    description:
      "Check your typing speed with our free WPM test online. Improve typing speed with structured practice and real-time accuracy tracking.",
    images: [
      {
        url: "/assets/typing1.png",
        width: 1200,
        height: 630,
        alt: "TypingSpeedCheck — Free Typing Speed Test Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Typing Speed Test — Check Your WPM Online Free",
    description:
      "Free WPM test online. Practice typing and improve your typing speed at TypingSpeedCheck.com.",
    images: ["/assets/typing1.png"],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TypingSpeedCheck",
    url: "https://typingspeedcheck.com",
    description:
      "Free online typing speed test. Check your WPM, practice typing, and improve typing speed with TypingSpeedCheck.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://typingspeedcheck.com/?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {/* ===== Header Top ===== */}
        <HeaderTop />

        {/* ===== Main Header ===== */}
        <Header />

        {/* ===== Page Content ===== */}
        {children}

        {/* ===== Back To Top Button ===== */}
        <BackToTopButton />

        {/* ===== Footer ===== */}
        <Footer />
      </body>
    </html>
  );
}
