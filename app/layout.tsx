import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, Lacquer } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const barlowSemiCondensed = Barlow_Semi_Condensed({
  variable: "--font-prachason-fallback",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const lacquer = Lacquer({
  variable: "--font-lacquer",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SUPAFLY",
  description: "SUPAFLY — Greenhouse Records · FIVERS · GENGO",
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlowSemiCondensed.variable} ${lacquer.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-black text-[#F2EFE9] font-sans overflow-x-clip selection:bg-[#F2EFE9] selection:text-black">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
