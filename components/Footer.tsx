import Image from "next/image";
import { kelompok } from "@/data/kelompok";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ocean py-12 text-butter">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt={`Logo ${kelompok.nama}`} width={56} height={56} className="rounded-2xl" />
          <Image
            src="/logo-uny.png"
            alt="Logo Universitas Negeri Yogyakarta"
            width={56}
            height={56}
            className="rounded-full bg-butter p-1"
          />
        </div>
        <p className="font-display text-xl font-bold">{kelompok.nama}</p>
        <p className="text-sm text-sky">
          {kelompok.program} · {kelompok.periode}
        </p>
        <p className="text-sm text-sky">{kelompok.universitas}</p>
        <p className="text-sm">{kelompok.lokasi ?? "Lokasi pengabdian segera diumumkan"}</p>
        {kelompok.instagram && (
          <a
            href={`https://instagram.com/${kelompok.instagram}`}
            className="text-sm font-semibold text-orange hover:text-blush"
          >
            @{kelompok.instagram}
          </a>
        )}
      </div>
    </footer>
  );
}
