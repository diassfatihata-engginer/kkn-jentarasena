import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { kirimSkrip } from "@/lib/skrip";
import { ambilPublik, type JamAnggota, type Kas } from "@/lib/sheet";
import { adaCloudinary } from "@/lib/cloudinary";
import { hariIni } from "@/lib/format";
import FormMasuk from "@/components/ruang/FormMasuk";
import PanelRuang from "@/components/ruang/PanelRuang";
import Pesan, { Memuat } from "@/components/Pesan";

export const metadata: Metadata = { title: "Ruang anggota", robots: { index: false } };

async function Isi({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  const tiket = (await cookies()).get("tiket")?.value;
  if (!tiket) return <FormMasuk />;
  const [r, publik] = await Promise.all([kirimSkrip({ aksi: "ruang", tiket }), ambilPublik()]);
  if (r.kode === "MASUK_LAGI") return <FormMasuk />;
  if (!r.ok) {
    return (
      <div className="mt-6">
        <Pesan judul="Ruang anggota belum bisa dibuka">{r.pesan}</Pesan>
      </div>
    );
  }
  return (
    <PanelRuang
      awal={tab ?? ""}
      bendahara={r.peran === "bendahara"}
      kas={r.kas as Kas}
      jam={(r.jam as { target: number; anggota: JamAnggota[] })}
      proker={publik.proker}
      posting={publik.posting}
      karya={publik.karya}
      versi={Number(r.versi ?? 0)}
      cloudinary={adaCloudinary()}
      hariIni={hariIni()}
    />
  );
}

export default function RuangPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  return (
    <main className="wadah max-w-5xl pt-12">
      <h1 className="judul-bagian">Ruang anggota</h1>
      <Suspense fallback={<Memuat apa="data" />}>
        <Isi searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
