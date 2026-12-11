import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Tracker from "@/components/Tracker";
import { bootScript, themeScript, noscriptStyle } from "@/lib/headScripts";
import MotionPrefs from "@/components/MotionPrefs";
import Boot from "@/components/Boot";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://prabhat-portfolio-productos.vercel.app"),
  openGraph: { type: "profile", firstName: "Prabhat", lastName: "Namdharani", siteName: "Prabhat OS · Product Manager", url: "/", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/", types: { "text/markdown": "/prabhat.md" } },
  title: "Prabhat OS · Product Manager",
  description: "Engineer turned product manager. Ex-Wells Fargo, MBA at XLRI Jamshedpur. Now shipping: PM roles for 2027.",
};

export const viewport: Viewport = { themeColor: "#07080a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + bootScript }} />
        <noscript dangerouslySetInnerHTML={{ __html: noscriptStyle }} />
      </head>
      <body>
        <MotionPrefs>
        <a href="#top" className="skip-link">Skip to content</a>
        <Boot />
        {children}
        <Tracker />
        <Analytics />
        <SpeedInsights />
        </MotionPrefs>
      </body>
    </html>
  );
}
