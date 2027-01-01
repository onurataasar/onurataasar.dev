import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// latin-ext carries ğ, ş, ı and İ.
const schibsted = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-schibsted",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains",
  preload: false,
});

const description =
  "Antalya'da yaşayan frontend geliştirici Onur Ata Asar'ın projeleri, yazıları ve geliştirici notları.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Onur Ata Asar", template: "%s | Onur Ata Asar" },
  description,
  openGraph: {
    siteName: "Onur Ata Asar",
    locale: "tr_TR",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@oenyuar",
    creator: "@oenyuar",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${schibsted.variable} ${jetbrains.variable} flex min-h-svh flex-col overflow-x-clip font-sans antialiased`}>
        <ThemeProvider>
          <a href="#icerik" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-bg focus:p-4">
            İçeriğe geç
          </a>
          <Navigation />
          <main id="icerik" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
