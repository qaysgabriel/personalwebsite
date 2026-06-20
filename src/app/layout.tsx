import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { portfolioConfig } from "@/data/portfolioConfig";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioConfig.profile.name} | ${portfolioConfig.profile.role}`,
  description: portfolioConfig.profile.aboutShort,
  keywords: [
    portfolioConfig.profile.role,
    "portfolio",
    "frontend developer",
    "web developer",
  ],
  authors: [{ name: portfolioConfig.profile.name }],
  openGraph: {
    title: `${portfolioConfig.profile.name} | Portfolio`,
    description: portfolioConfig.profile.aboutShort,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-bg-primary font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
