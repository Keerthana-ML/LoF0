import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Campus Lost & Found — Student-Only Item Recovery",
  description:
    "A friendly, privacy-first lost-and-found platform built exclusively for our college campus. Report lost or found items, verify ownership privately, and arrange safe handovers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-canvas text-ink selection:bg-primary-soft selection:text-primary-dark">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
