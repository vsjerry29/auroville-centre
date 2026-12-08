import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";

const satoshi = localFont({
  src: [
    { path: "../../public/fonts/satoshi-300.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/satoshi-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurovillecentre.org"),
  title: "Auroville Centre — A Think Tank from Auroville for Humanity as a Whole",
  description:
    "An international research and education think tank in Auroville, associated with SAIIER, dedicated to integral education, lifelong learning, and conscious evolution.",
  openGraph: {
    title: "Auroville Centre — Research, Integral Education & Human Development",
    description:
      "A transformative space for integral education, lifelong learning, research, and innovation — associated with SAIIER in Auroville.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/matrimandir-bg.webp",
        width: 2560,
        height: 1440,
        alt: "Matrimandir in Auroville",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auroville Centre",
    description:
      "A think tank from Auroville for humanity as a whole — associated with SAIIER.",
    images: ["/images/matrimandir-bg.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F7F2E9] text-[#1E2A1F] selection:bg-[#B5643E]/20 selection:text-[#1E2A1F]">
        {children}
      </body>
    </html>
  );
}
