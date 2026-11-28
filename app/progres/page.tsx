import { Suspense } from "react";
import { ambilData, judul, tanggalPendek } from "@/lib/sheet";

// Tampilkan jam tiap anggota? Ubah ke false untuk hanya menampilkan progres kelompok.
const TAMPILKAN_PER_ANGGOTA = true;

const fmt = (n: number) => n.toLocaleString("id-ID", { maximumFractionDigits: 1 });

async function ProgresView() {
  const hasil = await ambilData();
  if (!hasil.ok) {
    return <p className="mt-8 rounded-3xl bg-blush p-6 font-semibold">{hasil.pesan}</p>;
  }
  const { jam, diperbarui } = hasil.data;
  const n = jam.anggota.length;
  const rata = n ? jam.anggota.reduce((s, a) => s + a.total, 0) / n : 0;
  const terendah = n ? Math.min(...jam.anggota.map((a) => a.total)) : 0;
  const persen = jam.target > 0 ? Math.min(100, Math.round((rata / jam.target) * 100)) : 0;
  const totalKegiatan = jam.logbook.reduce((s, l) => s + l.durasi, 0);
  const terbaru = jam.logbook.slice(-10).reverse();

  return (
    <>
      <section className="mt-8 rounded-3xl bg-ocean p-7 text-butter">
        <p className="text-sm">Rata-rata jam pengabdian per anggota</p>
        <p className="font-display mt-1 text-5xl font-extrabold">
          {fmt(rata)} <span className="text-2xl font-bold text-sky">/ {fmt(jam.target)} jam</span>
        </p>
        <div className="mt-4 h-4 overflow-hidden rounded-full bg-butter/30">
          <div className="h-full rounded-full bg-orange" style={{ width: `${persen}%` }} />
        </div>
        <p className="mt-2 text-sm">{persen}% dari target</p>
      </section>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-sky p-5">
          <p className="text-sm">Total jam kegiatan kelompok</p>
          <p className="font-display text-3xl font-extrabold">{fmt(totalKegiatan)}</p>
        </div>
        <div className="rounded-3xl bg-butter p-5 ring-2 ring-ocean">
          <p className="text-sm">Jam terendah di kelompok</p>
          <p className="font-display text-3xl font-extrabold">{fmt(terendah)}</p>
        </div>
        <div className="rounded-3xl bg-butter p-5 ring-2 ring-ocean">
          <p className="text-sm">Jumlah kegiatan tercatat</p>
          <p className="font-display text-3xl font-extrabold">{jam.logbook.length}</p>
        </div>
      </div>

      {TAMPILKAN_PER_ANGGOTA && (
        <>
          <h2 className="font-display mt-10 text-2xl font-bold">Jam per Anggota</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {jam.anggota.map((a) => {
              const p = jam.target > 0 ? Math.min(100, (a.total / jam.target) * 100) : 0;
              return (
                <div key={a.nama} className="rounded-2xl border-2 border-ocean bg-white p-4">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{judul(a.nama)}</span>
                    <span>
                      {fmt(a.total)} / {fmt(jam.target)} jam
                    </span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-butter">
                    <div className="h-full rounded-full bg-pistachio" style={{ width: `${p}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <h2 className="font-display mt-10 text-2xl font-bold">Jurnal Kegiatan Terbaru</h2>
      {terbaru.length === 0 ? (
        <p className="mt-3 text-sm">Belum ada kegiatan tercatat.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-3xl border-2 border-ocean bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-sky">
              <tr>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Kegiatan</th>
                <th className="p-3">Proker</th>
                <th className="p-3 text-right">Durasi</th>
                <th className="p-3 text-right">Hadir</th>
              </tr>
            </thead>
            <tbody>
              {terbaru.map((l, i) => (
                <tr key={i} className="border-t border-sky">
                  <td className="p-3 whitespace-nowrap">{l.tanggal ? tanggalPendek(l.tanggal) : "-"}</td>
                  <td className="p-3 font-medium">{l.kegiatan}</td>
                  <td className="p-3">{l.proker}</td>
                  <td className="p-3 text-right whitespace-nowrap">{fmt(l.durasi)} jam</td>
                  <td className="p-3 text-right">{l.hadir}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4 text-xs">
        Data diambil langsung dari Google Spreadsheet pada{" "}
        {new Date(diperbarui).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB.
      </p>
    </>
  );
}

export default function ProgresPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <p className="inline-block rounded-full bg-orange px-4 py-1 text-sm font-semibold">Progres Jam</p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">Jam Pengabdian</h1>
      <p className="mt-3 max-w-2xl text-lg">
        Pantau capaian jam pengabdian kelompok terhadap target konversi mata kuliah.
      </p>
      <Suspense fallback={<p className="mt-8">Memuat data jam...</p>}>
        <ProgresView />
      </Suspense>
    </main>
  );
}
