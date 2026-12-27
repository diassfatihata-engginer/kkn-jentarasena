import { Suspense } from "react";
import Link from "next/link";
import { ambilData, judul, rupiah, tanggalPendek } from "@/lib/sheet";

// Tampilkan status bayar per anggota? Ubah ke false untuk hanya menampilkan ringkasan total.
const TAMPILKAN_PER_ANGGOTA = true;

async function DataKasView() {
  const hasil = await ambilData();
  if (!hasil.ok) {
    return <p className="mt-8 rounded-3xl bg-blush p-6 font-semibold">{hasil.pesan}</p>;
  }
  const { kas, diperbarui } = hasil.data;

  // Hanya minggu yang sudah tiba (sampai hari ini, WIB) yang ditampilkan di tabel
  const hariIni = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
  const idx = kas.minggu.map((m, i) => (m <= hariIni ? i : -1)).filter((i) => i >= 0);

  const jumlahBayar = kas.anggota.reduce((s, a) => s + a.bayar.filter(Boolean).length, 0);
  const masuk = jumlahBayar * kas.nominal;
  const keluar = kas.pengeluaran.reduce((s, p) => s + Number(p.nominal || 0), 0);
  const target = kas.anggota.length * idx.length * kas.nominal;
  const persen = target > 0 ? Math.min(100, Math.round((masuk / target) * 100)) : 0;

  return (
    <>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-ocean p-6 text-butter">
          <p className="text-sm">Saldo</p>
          <p className="font-display text-3xl font-extrabold">{rupiah(masuk - keluar)}</p>
        </div>
        <div className="rounded-3xl bg-pistachio p-6 text-white">
          <p className="text-sm">Pemasukan</p>
          <p className="font-display text-3xl font-extrabold">{rupiah(masuk)}</p>
        </div>
        <div className="rounded-3xl bg-blush p-6">
          <p className="text-sm">Pengeluaran</p>
          <p className="font-display text-3xl font-extrabold">{rupiah(keluar)}</p>
        </div>
      </div>

      <section className="mt-6 rounded-3xl border-2 border-ocean bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span>
            Iuran {rupiah(kas.nominal)} per anggota per minggu · {kas.anggota.length} anggota
          </span>
          <span>
            {persen}% dari target sampai hari ini ({rupiah(target)})
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-butter">
          <div className="h-full rounded-full bg-pistachio" style={{ width: `${persen}%` }} />
        </div>
      </section>

      <h2 className="font-display mt-10 text-2xl font-bold">Iuran Mingguan</h2>
      <div className="mt-4 overflow-x-auto rounded-3xl border-2 border-ocean bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-sky">
            <tr>
              {TAMPILKAN_PER_ANGGOTA && <th className="p-3">Nama</th>}
              {idx.map((i) => (
                <th key={i} className="p-3 text-center whitespace-nowrap">
                  {tanggalPendek(kas.minggu[i])}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TAMPILKAN_PER_ANGGOTA &&
              kas.anggota.map((a) => (
                <tr key={a.nama} className="border-t border-sky">
                  <td className="p-3 font-medium">{judul(a.nama)}</td>
                  {idx.map((i) => (
                    <td
                      key={i}
                      className={`p-3 text-center font-bold ${a.bayar[i] ? "text-pistachio" : "text-ocean/30"}`}
                    >
                      {a.bayar[i] ? "✓" : "–"}
                    </td>
                  ))}
                </tr>
              ))}
            <tr className="border-t-2 border-ocean bg-butter font-semibold">
              {TAMPILKAN_PER_ANGGOTA && <td className="p-3">Sudah bayar</td>}
              {idx.map((i) => (
                <td key={i} className="p-3 text-center">
                  {kas.anggota.filter((a) => a.bayar[i]).length}/{kas.anggota.length}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="font-display mt-10 text-2xl font-bold">Pengeluaran</h2>
      {kas.pengeluaran.length === 0 ? (
        <p className="mt-3 text-sm">Belum ada pengeluaran tercatat.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-3xl border-2 border-ocean bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-sky">
              <tr>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Keterangan</th>
                <th className="p-3">Kategori</th>
                <th className="p-3 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody>
              {kas.pengeluaran
                .slice()
                .reverse()
                .map((p, i) => (
                  <tr key={i} className="border-t border-sky">
                    <td className="p-3 whitespace-nowrap">{p.tanggal ? tanggalPendek(p.tanggal) : "-"}</td>
                    <td className="p-3">{p.keterangan}</td>
                    <td className="p-3">{p.kategori}</td>
                    <td className="p-3 text-right font-semibold">-{rupiah(Number(p.nominal))}</td>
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

export default function KeuanganPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <p className="inline-block rounded-full bg-pistachio px-4 py-1 text-sm font-semibold text-white">
        Transparansi
      </p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">Kas Kelompok</h1>
      <Suspense fallback={<p className="mt-8">Memuat data kas...</p>}>
        <DataKasView />
      </Suspense>
      <p className="mt-12 text-sm">
        Bendahara?{" "}
        <Link href="/admin/kas" className="font-semibold underline">
          Kelola kas
        </Link>
      </p>
    </main>
  );
}
