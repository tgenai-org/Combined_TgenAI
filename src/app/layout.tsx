import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "International Conference on Generative AI 2027",
  description:
    "Generative AI for Healthcare - Join us for the International Conference on Generative AI 2027.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
suppressHydrationWarning       lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${outfit.variable} scroll-smooth`}
    >
      <body suppressHydrationWarning className="antialiased selection:bg-primary-500 selection:text-white relative font-sans bg-[var(--color-bg)] text-[var(--color-fg)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
