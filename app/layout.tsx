import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const mogra = localFont({ src: "./fonts/mogra.woff2", variable: "--font-mogra", weight: "400" });
const pinyon = localFont({ src: "./fonts/pinyon.woff2", variable: "--font-pinyon", weight: "400" });
const josefin = localFont({ src: "./fonts/josefin.woff2", variable: "--font-josefin", weight: "100 700" });

export const metadata: Metadata = {
  title: { default: "Jentarasena | PLK UNY Mengabdi", template: "%s | Jentarasena" },
  description:
    "Website kelompok pengabdian mahasiswa Universitas Negeri Yogyakarta: profil, program kerja, peta desa, budaya Jawa, mural, dan posyandu.",
};

export const viewport: Viewport = { themeColor: "#0d1a85" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${mogra.variable} ${pinyon.variable} ${josefin.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
