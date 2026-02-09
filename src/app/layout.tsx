import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ColorfulNavbar from "@/components/ColorfulNavbar"; // ADD THIS

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Apu | Colorful Portfolio",
  description: "A vibrant and beautiful portfolio showcasing creative work",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} overflow-x-hidden`}>
        <ColorfulNavbar /> {/* ADD THIS - Will show on ALL pages */}
        <main>{children}</main>
      </body>
    </html>
  );
}
