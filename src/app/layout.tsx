import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Inter,
} from "next/font/google";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SunCity Mingles 22 Club | Exclusive Gentlemen's Association",
  description:
    "SunCity Mingles 22 Club is an exclusive gentlemen's association built on distinction, brotherhood, and refined leisure.",
  keywords: [
    "SunCity Mingles 22",
    "gentlemen's club",
    "exclusive association",
    "private members club",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-text">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
