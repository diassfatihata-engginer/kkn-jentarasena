import type { Metadata } from "next";
import { Suspense } from "react";
import { ambilPublik } from "@/lib/sheet";
import { jam as fmt, tanggalPanjang } from "@/lib/format";
import KepalaHalaman from "@/components/KepalaHalaman";
import ProgresProker from "@/components/ProgresProker";
import { Memuat } from "@/components/Pesan";

export const metadata: Metadata = { title: "Progres" };

async function Isi() {
  const { proker, riwayat, jam } = await ambilPublik();
  const jumlah = (s: string) => proker.filter((p) => p.status === s).length;
  const bagian = jam.target > 0 ? Math.min(100, (jam.rata / jam.target) * 100) : 0;
  const terbaru = jam.logbook.slice(-6).reverse();

  return (
    <>
      <dl className="grid grid-cols-3 overflow-hidden rounded-3xl">
        {[
          ["Direncanakan", jumlah("Perencanaan"), "bg-kunyit"],
          ["Berjalan", jumlah("Berjalan"), "bg-biru text-white"],
          ["Selesai", jumlah("Selesai"), "bg-sawah"],
        ].map(([label, n, kelas]) => (
          <div key={label} className={`flex flex-col-reverse p-4 sm:p-7 ${kelas}`}>
            <dt className="text-sm font-semibold sm:text-base">{label}</dt>
            <dd className="font-display text-5xl md:text-7xl">{n}</dd>
          </div>
        ))}
      </dl>

      <section className="grid gap-6 pt-16 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <h2 className="judul-bagian">Perkembangan tiap program</h2>
        <ProgresProker proker={proker} riwayat={riwayat} />
      </section>

      <section className="grid gap-6 pt-20 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <h2 className="judul-bagian">Jam pengabdian</h2>
        <div>
          <p className="font-display text-5xl md:text-7xl">{fmt(jam.rata)} jam</p>
          <div className="mt-5 h-4 overflow-hidden rounded-full bg-kertas">
            <div className="h-full rounded-full bg-jambon" style={{ width: `${bagian}%` }} />
          </div>
          <p className="mt-3">
            Rata-rata per anggota, dari target {fmt(jam.target)} jam. {jam.logbook.length} kegiatan sudah tercatat.
          </p>
          {terbaru.length > 0 && (
            <ul className="mt-8 border-t-2 border-tinta">
              {terbaru.map((l, i) => (
                <li key={i} className="flex items-baseline justify-between gap-6 border-b border-tinta/15 py-4">
                  <span>
                    <span className="block text-lg font-bold">{l.kegiatan}</span>
                    <span className="text-sm">{[l.tanggal && tanggalPanjang(l.tanggal), `${l.hadir} orang hadir`].filter(Boolean).join(", ")}</span>
                  </span>
                  <span className="font-display text-xl whitespace-nowrap">{fmt(l.durasi)} jam</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

export default function ProgresPage() {
  return (
    <main>
      <KepalaHalaman judul="Sudah sampai mana" motif="tangga" warnaMotif="text-langit">
        Kabar terbaru setiap program kerja, langsung dari kami yang mengerjakannya.
      </KepalaHalaman>
      <div className="wadah pt-14">
        <Suspense fallback={<Memuat apa="perkembangan" />}>
          <Isi />
        </Suspense>
      </div>
    </main>
  );
}
