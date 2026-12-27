import type { Metadata } from "next";
import { Suspense } from "react";
import { ambilPublik } from "@/lib/sheet";
import KepalaHalaman from "@/components/KepalaHalaman";
import TembokMural from "@/components/desa/TembokMural";
import { Memuat } from "@/components/Pesan";

export const metadata: Metadata = { title: "Mural desa" };

async function Isi() {
  return <TembokMural mural={(await ambilPublik()).karya.filter((k) => k.ruang === "mural")} />;
}

export default function MuralPage() {
  return (
    <main>
      <KepalaHalaman judul="Mural desa" keping="bata">
        Lihat rancangannya di tembok, ganti warna catnya, dan bayangkan hasilnya.
      </KepalaHalaman>
      <div className="wadah pt-14">
        <Suspense fallback={<Memuat apa="rancangan mural" />}>
          <Isi />
        </Suspense>
      </div>
    </main>
  );
}
