import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// SOFT rounds the serifs off; it is what makes the big word friendly
const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["SOFT", "opsz"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Honeycomb — wild honey, one valley at a time",
  description: "A product hero where honey floats in on balloons: five jars, each over the fantasy valley its flowers grow in, with pollen in the air and bees on the wing. Built from the SmartDuke Studio prompt.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#b98be8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
