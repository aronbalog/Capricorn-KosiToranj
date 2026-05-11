import type { Metadata } from "next";
import { Caveat, Geist, Syne } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kosi Toranj Coffee & Lounge bar | Rijeka",
  description:
    "Coffee & lounge in the heart of Rijeka. Hausbrandt Place of Excellence. Daytime coffee, evening lounge.",
  openGraph: {
    title: "Kosi Toranj Coffee & Lounge bar",
    description: "Futuristic lounge energy, classic coffee craft — Rijeka.",
    type: "website",
    locale: "en_HR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${syne.variable} ${caveat.variable}`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
