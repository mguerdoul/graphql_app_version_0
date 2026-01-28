import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ThemeProvider } from "@/providers/theme-provider";
import Footer from "@/components/Footer";
import { websiteConfig } from "@/config/site";

import NextProgress from "@/components/next-progress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${websiteConfig.siteName}`,
  description: websiteConfig.description,
  keywords: websiteConfig.keywords,
  authors: [{ name: websiteConfig.author.name }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextProgress color="#ff2056" />
        <ThemeProvider
          attribute="data-theme"
          disableTransitionOnChange
          defaultTheme="light"
          enableSystem={false}
        >
          <div className="container mx-auto px-4 md:px-2 lg:px-5">
            <Header />
            {children}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
