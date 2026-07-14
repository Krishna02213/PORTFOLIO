import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krishna Sen | Software Engineer & AI Developer",
  description: "Building intelligent software that solves real-world problems through AI, scalable backend systems, and modern web technologies. Software Engineer • AI Developer • Full Stack Developer • Machine Learning Enthusiast",
  keywords: ["Software Engineer", "AI Developer", "Full Stack Developer", "Machine Learning", "Python", "React", "Next.js", "Flask", "Krishna Sen"],
  authors: [{ name: "Krishna Sen" }],
  openGraph: {
    title: "Krishna Sen | Software Engineer & AI Developer",
    description: "Building intelligent software that solves real-world problems through AI, scalable backend systems, and modern web technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Sen | Software Engineer & AI Developer",
    description: "Building intelligent software that solves real-world problems through AI, scalable backend systems, and modern web technologies.",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
