import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const lilita = localFont({ src: "./fonts/lilita-one.woff2", variable: "--font-lilita", weight: "400" });
const figtree = localFont({ src: "./fonts/figtree.woff2", variable: "--font-figtree", weight: "300 900" });

export const metadata: Metadata = {
  title: { default: "Jentarasena | PLK UNY Mengabdi", template: "%s | Jentarasena" },
  description:
    "Website kelompok pengabdian mahasiswa Universitas Negeri Yogyakarta: profil, program kerja, dokumentasi, dan transparansi kas.",
};

export const viewport: Viewport = { themeColor: "#fff7dd" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${lilita.variable} ${figtree.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
