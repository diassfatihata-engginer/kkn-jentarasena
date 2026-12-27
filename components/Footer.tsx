import Image from "next/image";
import tali from "@/components/aset/tali.png";
import { kelompok } from "@/data/kelompok";
import Logo from "@/components/Logo";
import Wordmark from "@/components/Wordmark";

export default function Footer() {
  return (
    <footer className="mt-28 bg-biru text-white">
      {/* Tali lanyard sebagai pita */}
      <div className="h-12 overflow-hidden bg-tinta" aria-hidden="true">
        <div className="h-[200vw] w-12 origin-top-left translate-x-[200vw] rotate-90" style={{ backgroundImage: `url(${tali.src})`, backgroundSize: "48px auto" }} />
      </div>
      <div className="wadah grid gap-10 py-16 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <Wordmark className="w-64 bg-mentega" />
          <p className="mt-8 max-w-md leading-relaxed">
            {kelompok.program}, {kelompok.periode}
            <br />
            {kelompok.lokasi ?? "Lokasi pengabdian segera diumumkan"}
          </p>
          {kelompok.instagram && (
            <a href={`https://instagram.com/${kelompok.instagram}`} className="mt-3 inline-block font-bold underline">
              @{kelompok.instagram}
            </a>
          )}
        </div>
        <div className="flex items-center gap-6">
          <Logo className="size-24" />
          <Image src="/logo-uny.png" alt="Logo Universitas Negeri Yogyakarta" width={96} height={96} className="h-24 w-auto" />
        </div>
      </div>
    </footer>
  );
}
