import Link from "next/link";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/anggota", label: "Anggota" },
  { href: "/proker", label: "Proker" },
  { href: "/dokumentasi", label: "Dokumentasi" },
  { href: "/keuangan", label: "Keuangan" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-ocean text-butter">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="font-display text-xl font-bold">
          Jentarasena<span className="text-orange">.Mengabdi</span>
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