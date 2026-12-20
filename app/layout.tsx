import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { getSanitySiteContent } from "@/lib/sanity";

const inter = Inter({ subsets: ["latin"] });

const fallbackMetadata: Metadata = {
  title: "Devvore — Websites, AI Booking & Marketing for Niagara Local Businesses",
  description: "Devvore builds websites, AI booking assistants and Facebook/Instagram marketing for Niagara-area local businesses. More calls, more bookings, less missed work.",
  icons: {
    icon: "/fav2.svg", // Path to favicon in the public folder
  },
};

export async function generateMetadata(): Promise<Metadata> {
  try {
    const content = await getSanitySiteContent();
    return {
      ...fallbackMetadata,
      title: content?.seoTitle || fallbackMetadata.title,
      description: content?.seoDescription || fallbackMetadata.description,
    };
  } catch {
    return fallbackMetadata;
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}