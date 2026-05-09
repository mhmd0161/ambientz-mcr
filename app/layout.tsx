import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AMBIENTZ MCR — Premium Car Customisation in Manchester",
  description:
    "Ambient lighting, starlight roofs, CarPlay & Android Auto, ghost immobilisers and dash cameras. Manchester's premium aftermarket install studio. Finance available.",
  metadataBase: new URL("https://ambientzmcr.example"),
  openGraph: {
    title: "AMBIENTZ MCR",
    description:
      "Premium ambient lighting, starlight roofs and aftermarket installs in Manchester.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="relative min-h-screen bg-black font-sans text-white antialiased">
        <div className="relative z-10 flex min-h-screen flex-col">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
