import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Caveat, Geist, Syne } from "next/font/google";
import { dictionaries } from "@/lib/dictionaries";
import { LOCALE_COOKIE, parseLocale } from "@/lib/locale";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const { meta } = dictionaries[locale];

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: locale === "hr" ? "hr_HR" : "en_US",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const htmlLang = locale === "hr" ? "hr" : "en";

  return (
    <html lang={htmlLang} className={`${geistSans.variable} ${syne.variable} ${caveat.variable}`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
