import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/component/Navbar";
import Bottom from "@/component/Bottom";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rahul Rex | Portfolio",
  description: "Portfolio of Rahul Rex, built with Next.js, TypeScript, and Tailwind CSS.",
};

// Tints the phone browser's toolbar and scrollbars to match the dark page.
export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-dvh flex-col antialiased bg-neutral-950 text-white`}
      >
        <Navbar/>

        <div className="mx-auto w-full max-w-[900px] flex-1 p-4 sm:p-6">
          {children}
        </div>
        <Bottom/>
        <Analytics/>
      </body>
    </html>
  );
}
