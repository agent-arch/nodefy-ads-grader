import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

export const metadata: Metadata = {
  title: "Google Ads Grader | Nodefy",
  description: "Gratis Google Ads performance analyse — ontdek hoe jouw campagnes scoren ten opzichte van je branche.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={hanken.variable}>
      <body className="bg-[#0a0a0a] text-white font-[family-name:var(--font-hanken)] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
