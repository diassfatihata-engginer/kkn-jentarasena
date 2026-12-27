import Image from "next/image";
import { kelompok } from "@/data/kelompok";
import Motif from "@/components/Motif";

export default function Footer() {
  return (
    <footer className="mt-24 overflow-hidden bg-tinta text-kertas">
      <div className="wadah grid gap-8 md:grid-cols-[1fr_auto]">
        <div className="py-14">
          <p className="font-display text-4xl">{kelompok.nama}</p>
          <p className="mt-3 max-w-md leading-relaxed">
            {kelompok.program}, {kelompok.periode}
            <br />
            {kelompok.lokasi ?? "Lokasi pengabdian segera diumumkan"}
          </p>
          {kelompok.instagram && (
            <a href={`https://instagram.com/${kelompok.instagram}`} className="mt-3 inline-block font-bold underline">
              @{kelompok.instagram}
            </a>
          )}
          <div className="mt-8 flex items-center gap-4">
            <Image src="/logo-uny.png" alt="Logo Universitas Negeri Yogyakarta" width={52} height={52} className="h-13 w-auto" />
            <p className="text-sm">
              {kelompok.universitas}
            </p>
          </div>
        </div>
        <Motif nama="sawah" className="hidden size-72 self-end text-sawah md:block" />
      </div>
    </footer>
  );
}
