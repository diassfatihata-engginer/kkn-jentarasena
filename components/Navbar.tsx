import Image from "next/image";
import Link from "next/link";
import { kelompok } from "@/data/kelompok";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/anggota", label: "Anggota" },
  { href: "/proker", label: "Proker" },
  { href: "/dokumentasi", label: "Dokumentasi" },
  { href: "/progres", label: "Progres" },
  { href: "/keuangan", label: "Keuangan" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-ocean text-butter">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link href="/" className="font-display flex items-center gap-3 text-xl font-bold">
          <Image
            src="/logo.png"
            alt={`Logo ${kelompok.nama}`}
            width={40}
            height={40}
            className="rounded-xl"
            priority
          />
          <span>
            {kelompok.nama}
            <span className="ml-2 text-sm font-medium text-orange">UNY Mengabdi</span>
          </span>
        </Link>
        <ul className="flex flex-wrap gap-4 text-sm font-medium">
          {menu.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="hover:text-blush">
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
