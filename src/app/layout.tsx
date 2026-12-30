import type { Metadata } from "next";
import {
  Archivo,
  Caveat,
  Cormorant_Garamond,
  Poppins,
  Inter,
} from "next/font/google";
import "./globals.css";
import { FloatingChat } from "@/components/FloatingChat";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Qodo | Education Management Software for Preschools, Schools & Colleges",
  description:
    "All-in-one cloud education management software for preschools, K-12 schools and colleges—unifying admissions, attendance, fees, academics and parent-faculty communication.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon-32x32.png"],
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
      className={`${archivo.variable} ${cormorant.variable} ${caveat.variable} ${poppins.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#f7f3ea] text-[#1d1b3a]">
        {children}
        <FloatingChat />
      </body>
    </html>
  );
}
