import { Suspense } from "react";

// Tampilkan status bayar per anggota? Ubah ke false untuk hanya menampilkan ringkasan total.
const TAMPILKAN_PER_ANGGOTA = true;

type DataKas = {
  diperbarui: string;
  nominal: number; // iuran per minggu per anggota
  minggu: string[]; // contoh: "2026-11-27"
  anggota: { nama: string; bayar: boolean[] }[];
  pengeluaran: { tanggal: string; keterangan: string; kategori: string; nominal: number }[];
};

const rupiah = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");

const tanggalPendek = (s: string) =>
  new Date(`${s}T00:00:00+07:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Jakarta",
  });

async function DataKasView() {
  const url = process.env.KAS_API_URL;
  if (!url) {
    return (
      <p className="mt-8 rounded-3xl bg-orange p-6 font-semibold">
        Alamat Spreadsheet belum diatur (KAS_API_URL).
      </p>
    );
  }

  let kas: DataKas;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("gagal");
    kas = await res.json();
    if (!Array.isArray(kas.anggota) || !Array.isArray(kas.minggu)) throw new Error("format");
  } catch {
    return (
      <p className="mt-8 rounded-3xl bg-blush p-6 font-semibold">
        Data kas belum bisa dimuat. Coba lagi beberapa saat lagi.
      </p>
    );
  }

  const pengeluaranList = kas.pengeluaran ?? [];
  const jumlahBayar = kas.anggota.reduce((s, a) => s + a.bayar.filter(Boolean).length, 0);
  const masuk = jumlahBayar * kas.nominal;
  const keluar = pengeluaranList.reduce((s, p) => s + Number(p.nominal || 0), 0);
  const target = kas.anggota.length * kas.minggu.length * kas.nominal;
  const persen = target > 0 ? Math.min(100, Math.round((masuk / target) * 100)) : 0;

  const perMinggu = kas.minggu.map((_, i) => kas.anggota.filter((a) => a.bayar[i]).length);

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
          <span>{persen}% dari target {rupiah(target)}</span>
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
              {kas.minggu.map((m) => (
                <th key={m} className="p-3 text-center whitespace-nowrap">
                  {tanggalPendek(m)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TAMPILKAN_PER_ANGGOTA &&
              kas.anggota.map((a) => (
                <tr key={a.nama} className="border-t border-sky">
                  <td className="p-3 font-medium">{a.nama}</td>
                  {kas.minggu.map((m, i) => (
                    <td
                      key={m}
                      className={`p-3 text-center font-bold ${a.bayar[i] ? "text-pistachio" : "text-ocean/30"}`}
                    >
                      {a.bayar[i] ? "✓" : "–"}
                    </td>
                  ))}
                </tr>
              ))}
            <tr className="border-t-2 border-ocean bg-butter font-semibold">
              {TAMPILKAN_PER_ANGGOTA && <td className="p-3">Sudah bayar</td>}
              {perMinggu.map((n, i) => (
                <td key={i} className="p-3 text-center">
                  {n}/{kas.anggota.length}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="font-display mt-10 text-2xl font-bold">Pengeluaran</h2>
      {pengeluaranList.length === 0 ? (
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
              {pengeluaranList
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
        {new Date(kas.diperbarui).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB.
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
    </main>
  );
}
