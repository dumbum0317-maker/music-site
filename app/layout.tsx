import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BuddhaPresence } from "@/components/BuddhaPresence";
import { ScrollInteractions } from "@/components/ScrollInteractions";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.artist} | ${site.style}`,
  description: `${site.artist} is a ${site.style} producer and DJ based in Shenzhen, China.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <ScrollInteractions />
        <BuddhaPresence />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
