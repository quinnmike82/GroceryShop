import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import BottomNav from "../components/layout/BottomNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "FreshMarket | Freshness Delivered Daily",
  description:
    "Quality local produce, organic dairy, and pantry essentials delivered to your door.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jakarta.variable} font-sans bg-slate-50 text-slate-900 antialiased`}
      >
        <Header />
        <main className="pt-16 pb-24 md:pb-8 min-h-screen">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
