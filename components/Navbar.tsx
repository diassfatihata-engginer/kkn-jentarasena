"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { kelompok } from "@/data/kelompok";

const menu = [
  { href: "/tentang", label: "Tentang", garis: "bg-jambon" },
  { href: "/anggota", label: "Anggota", garis: "bg-biru" },
  { href: "/proker", label: "Proker", garis: "bg-sawah" },
  { href: "/progres", label: "Progres", garis: "bg-kunyit" },
  { href: "/dokumentasi", label: "Dokumentasi", garis: "bg-jambon" },
];

export default function Navbar() {
  const alamat = usePathname();
  const [buka, setBuka] = useState(false);

  useEffect(() => {
    const tutup = (e: KeyboardEvent) => e.key === "Escape" && setBuka(false);
    window.addEventListener("keydown", tutup);
    return () => window.removeEventListener("keydown", tutup);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-latar">
      <nav aria-label="Menu utama" className="wadah flex flex-wrap items-center justify-between">
        <Link href="/" onClick={() => setBuka(false)} className="font-display flex items-center gap-3 py-2.5 text-2xl">
          <Logo className="size-12" />
          {kelompok.nama}
        </Link>

        <button
          type="button"
          onClick={() => setBuka(!buka)}
          aria-expanded={buka}
          aria-controls="menu"
          className="min-h-11 rounded-xl bg-tinta px-4 font-bold text-kertas lg:hidden"
        >
          {buka ? "Tutup" : "Menu"}
        </button>

        <ul
          id="menu"
          className={`${buka ? "grid" : "hidden"} w-full grid-cols-2 gap-x-6 pb-4 font-semibold lg:flex lg:w-auto lg:gap-7 lg:pb-0`}
        >
          {menu.map((m) => {
            const aktif = alamat.startsWith(m.href);
            return (
              <li key={m.href}>
                <Link
                  href={m.href}
                  onClick={() => setBuka(false)}
                  aria-current={aktif ? "page" : undefined}
                  className="group block py-3 lg:pt-5 lg:pb-4"
                >
                  {m.label}
                  <span
                    className={`mt-0.5 block h-1.5 rounded-full ${m.garis} ${aktif ? "" : "opacity-0 group-hover:opacity-100"}`}
                  />
                </Link>
              </li>
            );
          })}
          <li className="col-span-2 mt-2 lg:mt-0 lg:self-center">
            <Link href="/ruang" onClick={() => setBuka(false)} className="tombol min-h-11 w-full bg-tinta px-5 text-kertas lg:w-auto">
              Ruang anggota
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
