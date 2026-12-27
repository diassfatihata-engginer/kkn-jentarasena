import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { kirimSkrip } from "@/lib/skrip";
import { hariIni } from "@/lib/format";
import KepalaHalaman from "@/components/KepalaHalaman";
import Pesan, { Memuat } from "@/components/Pesan";
import Peragaan from "@/components/posyandu/Peragaan";
import PanelKader, { type Anak, type Ukur } from "@/components/posyandu/PanelKader";
import FormMasuk from "@/components/ruang/FormMasuk";

export const metadata: Metadata = { title: "Tumbuh kembang anak" };

function Umum() {
  return (
    <>
      <Peragaan />
      <section className="mt-20 grid gap-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="judul-bagian">Data anak dijaga</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed">
            Nama, berat, dan tinggi anak hanya bisa dibuka kader posyandu. Orang tua bisa melihat catatan anaknya lewat kader saat posyandu.
          </p>
        </div>
        <div>
          <h2 className="judul-bagian">Masuk sebagai kader</h2>
          <FormMasuk kader />
        </div>
      </section>
    </>
  );
}

async function Isi() {
  const tiket = (await cookies()).get("tiketKader")?.value;
  if (!tiket) return <Umum />;
  const h = await kirimSkrip({ aksi: "posyandu", tiket });
  if (h.kode === "MASUK_LAGI") return <Umum />;
  if (!h.ok) return <Pesan judul="Data posyandu belum bisa dibuka">{h.pesan}</Pesan>;
  return <PanelKader anak={h.anak as Anak[]} ukur={h.ukur as Ukur[]} hariIni={hariIni()} />;
}

export default function PosyanduPage() {
  return (
    <main>
      <KepalaHalaman judul="Tumbuh kembang" keping="pohon">
        Timbangan digital untuk posyandu. Pilih nama anak, timbang, dan datanya langsung tercatat.
      </KepalaHalaman>
      <div className="wadah pt-14">
        <Suspense fallback={<Memuat apa="halaman posyandu" />}>
          <Isi />
        </Suspense>
      </div>
    </main>
  );
}
