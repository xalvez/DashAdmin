import type { Metadata } from "next";
// Import Cairo instead of Geist
import { Cairo, Inter } from "next/font/google";
import { Tajawal } from "next/font/google";
import { Almarai } from "next/font/google";
import { Readex_Pro } from "next/font/google";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});


// Configure Cairo
const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-cairo",
});

// Configure Tajawal with various weights for visual hierarchy
const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-almarai",
});

const readex = Readex_Pro({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-readex",
});

const ibmPlex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex",
});

export const metadata: Metadata = {
  title: "طاباباتي | لوحة التحكم",
  description: "نظام إدارة الرعاية الطبية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      className={cn("h-full", "antialiased", tajawal.variable, "font-sans", inter.variable)}
      dir="rtl"
    >
      {/* Apply the font class to the body */}
      <body
        className={`${tajawal.className} min-h-full flex flex-col bg-[#f4f7fe]`}
      >
        {children}
         <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
