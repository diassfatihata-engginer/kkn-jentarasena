import type { Metadata } from "next";
import { Suspense } from "react";
import { ambilPublik } from "@/lib/sheet";
import KepalaHalaman from "@/components/KepalaHalaman";
import PenampilPeta from "@/components/desa/PenampilPeta";
import { Memuat } from "@/components/Pesan";

export const metadata: Metadata = { title: "Peta desa" };

const rencana = [
  ["Batas wilayah", "Batas dusun, RW, dan RT."],
  ["Fasilitas umum", "Masjid, sekolah, posyandu, balai, dan titik penting lain."],
  ["Daerah rawan", "Lokasi yang berpotensi terdampak banjir atau longsor."],
  ["Jalur aman", "Titik kumpul, jalur evakuasi, dan lokasi aman."],
];

async function Isi() {
  const peta = (await ambilPublik()).karya.filter((k) => k.ruang === "peta");
  if (peta.length) return <PenampilPeta peta={peta} />;
  return (
    <>
      <div className="grid min-h-80 place-items-center rounded-3xl border-4 border-dashed border-langit bg-[linear-gradient(#dbe7ff_1px,transparent_1px),linear-gradient(90deg,#dbe7ff_1px,transparent_1px)] bg-[size:34px_34px] p-8 text-center">
        <p className="max-w-md bg-latar p-4 text-lg leading-relaxed">
          <b className="font-display block text-3xl font-normal">Peta sedang disusun</b>
          Tim Pendidikan Geografi akan memasang petanya di sini setelah survei wilayah.
        </p>
      </div>
      <h2 className="judul-bagian mt-14">Yang akan ada di peta</h2>
      <dl className="mt-6 grid gap-x-16 sm:grid-cols-2">
        {rencana.map(([a, b]) => (
          <div key={a} className="border-t-2 border-tinta py-4">
            <dt className="font-display text-2xl">{a}</dt>
            <dd className="mt-1 leading-relaxed">{b}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function PetaPage() {
  return (
    <main>
      <KepalaHalaman judul="Peta desa" keping="matahari">
        Kenali wilayah desa, dan ketahui ke mana harus pergi saat keadaan darurat.
      </KepalaHalaman>
      <div className="wadah pt-14">
        <Suspense fallback={<Memuat apa="peta" />}>
          <Isi />
        </Suspense>
      </div>
    </main>
  );
}
