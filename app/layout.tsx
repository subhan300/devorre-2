import type React from "react";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { getSanitySiteContent } from "@/lib/sanity";

const geist = Geist({ subsets: ["latin"] });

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // VisualEditing is the overlay that lets the Studio Presentation tool
  // connect to this page (postMessage handshake + click-to-edit). Without
  // it Presentation shows "Unable to connect". Only rendered in draft mode,
  // so normal visitors never load it.
  const { isEnabled: isDraftMode } = await draftMode();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={geist.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="devvore-theme"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {isDraftMode && <VisualEditing />}
      </body>
    </html>
  );
}
