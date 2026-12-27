import type { Metadata } from "next";
import { Suspense } from "react";
import { ambilPublik } from "@/lib/sheet";
import KepalaHalaman from "@/components/KepalaHalaman";
import Busana from "@/components/desa/Busana";
import Pranatacara from "@/components/desa/Pranatacara";
import { Memuat } from "@/components/Pesan";

export const metadata: Metadata = { title: "Budaya Jawa" };

async function Isi() {
  const { karya } = await ambilPublik();
  return (
    <>
      <Busana karya={karya.filter((k) => k.ruang === "busana")} />
      <div className="h-24" />
      <Pranatacara karya={karya.filter((k) => k.ruang === "pranatacara")} />
    </>
  );
}

export default function BudayaPage() {
  return (
    <main>
      <KepalaHalaman judul="Budaya Jawa" keping="buku">
        Mengenal busana sesuai gagraknya, dan berlatih menjadi pranatacara.
      </KepalaHalaman>
      <div className="wadah pt-14">
        <Suspense fallback={<Memuat apa="materi budaya" />}>
          <Isi />
        </Suspense>
      </div>
    </main>
  );
}
