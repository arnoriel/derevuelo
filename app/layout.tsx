import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Derevuelo | Business Consulting",
  description:
    "Derevuelo is a premier business consulting firm helping organizations achieve strategic clarity, operational excellence, and sustainable growth.",
  keywords: [
    "business consulting",
    "strategic advisory",
    "business transformation",
    "growth solutions",
    "management consulting",
    "Derevuelo",
  ],
  authors: [{ name: "Derevuelo" }],
  creator: "Derevuelo",
  openGraph: {
    title: "Derevuelo | Business Consulting",
    description:
      "Transform your business with expert strategic guidance from Derevuelo.",
    type: "website",
    locale: "en_US",
    siteName: "Derevuelo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Derevuelo | Business Consulting",
    description: "Transform your business with expert strategic guidance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} font-sans antialiased bg-dark text-white`}
      >
        {children}
      </body>
    </html>
  );
}
