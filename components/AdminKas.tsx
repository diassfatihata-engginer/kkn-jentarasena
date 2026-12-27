"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Kas } from "@/lib/sheet";
import { judul, tanggalPendek } from "@/lib/sheet";

const KATEGORI = ["Administrasi", "Konsumsi", "Transportasi", "Peralatan", "Proker", "Lain-lain"];
const kolom =
  "mt-1 w-full rounded-xl border-2 border-ocean bg-white px-3 py-2 text-sm outline-none focus:border-blush";

export default function AdminKas({ kas, hariIni }: { kas: Kas; hariIni: string }) {
  const router = useRouter();
  const [sandi, setSandi] = useState("");
  const [semuaMinggu, setSemuaMinggu] = useState(false);
  const [ubah, setUbah] = useState<Record<string, boolean>>({});
  const [sibuk, setSibuk] = useState(false);
  const [info, setInfo] = useState("");

  // Pengeluaran baru
  const [tgl, setTgl] = useState("");
  const [ket, setKet] = useState("");
  const [kat, setKat] = useState(KATEGORI[0]);
  const [nominal, setNominal] = useState("");

  // Minggu yang ditampilkan: yang sudah tiba + 1 minggu berikutnya (atau semua)
  const sudahTiba = kas.minggu.filter((m) => m <= hariIni).length;
  const idx = kas.minggu
    .map((_, i) => i)
    .filter((i) => semuaMinggu || i < sudahTiba + 1);

  const kunci = (nama: string, minggu: string) => `${nama}|${minggu}`;
  const nilai = (nama: string, minggu: string, awal: boolean) => ubah[kunci(nama, minggu)] ?? awal;

  function klik(nama: string, minggu: string, awal: boolean) {
    const k = kunci(nama, minggu);
    const sekarang = nilai(nama, minggu, awal);
    setUbah((l) => {
      const baru = { ...l };
      if (!sekarang === awal) delete baru[k];
      else baru[k] = !sekarang;
      return baru;
    });
  }

  async function kirim(muatan: Record<string, unknown>) {
    const res = await fetch("/api/kas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode: sandi, ...muatan }),
    });
    return res.json();
  }

  async function simpanIuran() {
    if (!sandi) return setInfo("Isi kata sandi admin dulu.");
    const perubahan = Object.entries(ubah).map(([k, v]) => {
      const [nama, minggu] = k.split("|");
      return { nama, minggu, nilai: v };
    });
    if (perubahan.length === 0) return setInfo("Belum ada perubahan.");
    setSibuk(true);
    setInfo("Menyimpan...");
    try {
      const hasil = await kirim({ aksi: "bayar", perubahan });
      if (hasil.ok) {
        setUbah({});
        setInfo(`Tersimpan (${hasil.diubah ?? perubahan.length} perubahan).`);
        router.refresh();
      } else setInfo(`Gagal: ${hasil.pesan ?? "tidak diketahui"}`);
    } catch {
      setInfo("Gagal menghubungi server.");
    }
    setSibuk(false);
  }

  async function simpanPengeluaran() {
    if (!sandi) return setInfo("Isi kata sandi admin dulu.");
    if (!ket.trim() || !(Number(nominal) > 0)) return setInfo("Isi keterangan dan nominal pengeluaran.");
    setSibuk(true);
    setInfo("Menyimpan...");
    try {
      const hasil = await kirim({
        aksi: "pengeluaran",
        tanggal: tgl || hariIni,
        keterangan: ket,
        kategori: kat,
        nominal: Number(nominal),
      });
      if (hasil.ok) {
        setKet("");
        setNominal("");
        setInfo("Pengeluaran tersimpan.");
        router.refresh();
      } else setInfo(`Gagal: ${hasil.pesan ?? "tidak diketahui"}`);
    } catch {
      setInfo("Gagal menghubungi server.");
    }
    setSibuk(false);
  }

  const jumlahUbah = Object.keys(ubah).length;

  return (
    <>
      <section className="mt-8 rounded-3xl border-2 border-ocean bg-white p-6">
        <label className="text-sm font-semibold">
          Kata sandi admin
          <input type="password" value={sandi} onChange={(e) => setSandi(e.target.value)} className={kolom} />
        </label>
        {info && <p className="mt-3 text-sm font-semibold">{info}</p>}
      </section>

      <h2 className="font-display mt-10 text-2xl font-bold">Centang Iuran</h2>
      <p className="mt-1 text-sm">Centang anggota yang sudah membayar, lalu klik Simpan perubahan.</p>
      <label className="mt-3 flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" checked={semuaMinggu} onChange={(e) => setSemuaMinggu(e.target.checked)} />
        Tampilkan semua minggu
      </label>

      <div className="mt-4 overflow-x-auto rounded-3xl border-2 border-ocean bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-sky">
            <tr>
              <th className="p-3">Nama</th>
              {idx.map((i) => (
                <th key={i} className="p-3 text-center whitespace-nowrap">
                  {tanggalPendek(kas.minggu[i])}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {kas.anggota.map((a) => (
              <tr key={a.nama} className="border-t border-sky">
                <td className="p-3 font-medium">{judul(a.nama)}</td>
                {idx.map((i) => {
                  const m = kas.minggu[i];
                  const awal = a.bayar[i] === true;
                  const berubah = kunci(a.nama, m) in ubah;
                  return (
                    <td key={i} className={`p-3 text-center ${berubah ? "bg-orange/40" : ""}`}>
                      <input
                        type="checkbox"
                        aria-label={`${a.nama} ${m}`}
                        checked={nilai(a.nama, m, awal)}
                        onChange={() => klik(a.nama, m, awal)}
                        className="h-5 w-5 accent-pistachio"
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        onClick={simpanIuran}
        disabled={sibuk || jumlahUbah === 0}
        className="mt-4 rounded-full bg-pistachio px-8 py-3 font-semibold text-white disabled:opacity-50"
      >
        {jumlahUbah > 0 ? `Simpan ${jumlahUbah} perubahan` : "Simpan perubahan"}
      </button>

      <h2 className="font-display mt-12 text-2xl font-bold">Catat Pengeluaran</h2>
      <section className="mt-4 grid gap-4 rounded-3xl border-2 border-ocean bg-white p-6 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Tanggal (kosongkan = hari ini)
          <input type="date" value={tgl} onChange={(e) => setTgl(e.target.value)} className={kolom} />
        </label>
        <label className="text-sm font-semibold">
          Kategori
          <select value={kat} onChange={(e) => setKat(e.target.value)} className={kolom}>
            {KATEGORI.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Keterangan
          <input
            value={ket}
            onChange={(e) => setKet(e.target.value)}
            placeholder="contoh: Fotokopi proposal"
            className={kolom}
          />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Nominal (angka saja, tanpa Rp)
          <input
            type="number"
            min="0"
            value={nominal}
            onChange={(e) => setNominal(e.target.value)}
            placeholder="25000"
            className={kolom}
          />
        </label>
        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={simpanPengeluaran}
            disabled={sibuk}
            className="rounded-full bg-blush px-8 py-3 font-semibold disabled:opacity-50"
          >
            Simpan pengeluaran
          </button>
        </div>
      </section>
    </>
  );
}
