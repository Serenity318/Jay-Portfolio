import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

const siteUrl = "https://jay-portfolio-eta-blush.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jay Lieow | Full-Stack Software Engineer",
  description:
    "Full-stack software engineer moving into AI engineering, with over a year of Java/Spring Boot and React work on port logistics, e-procurement and payment systems, including an internship. Recently built and evaluated a retrieval-augmented (RAG) Q&A system over Malaysian tax documents.",
  keywords: [
    "Jay Lieow",
    "Full-Stack Software Engineer",
    "Spring Boot",
    "React",
    "Next.js",
    "Microservices",
    "Kafka",
  ],
  authors: [{ name: "Jay Lieow" }],
  openGraph: {
    title: "Jay Lieow | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer moving into AI engineering, with over a year of Java/Spring Boot and React work on port logistics, e-procurement and payment systems, including an internship. Recently built and evaluated a retrieval-augmented (RAG) Q&A system over Malaysian tax documents.",
    url: siteUrl,
    siteName: "Jay Lieow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jay Lieow | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer moving into AI engineering, with over a year of Java/Spring Boot and React work on port logistics, e-procurement and payment systems, including an internship. Recently built and evaluated a retrieval-augmented (RAG) Q&A system over Malaysian tax documents.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
