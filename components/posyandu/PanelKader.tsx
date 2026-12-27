"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { tanggalPanjang } from "@/lib/format";
import AlatTimbang from "@/components/posyandu/AlatTimbang";
import Grafik from "@/components/posyandu/Grafik";

export type Anak = { id: string; nama: string; lahir: string; kelamin: string };
export type Ukur = { id: string; tanggal: string; jam: string; anak: string; umur: number; berat: number; tinggi: number; sumber: string };
type Jawab = { ok: boolean; pesan?: string; id?: string; ukur?: Ukur; aktif?: { id: string } | null; terakhir?: Ukur | null };

async function kirim(muatan: Record<string, unknown>): Promise<Jawab> {
  try {
    const r = await fetch("/api/posyandu", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(muatan) });
    if (r.status === 401) location.reload();
    return await r.json();
  } catch {
    return { ok: false, pesan: "Internet terputus. Coba lagi." };
  }
}

const angka = (n: number) => n.toLocaleString("id-ID", { maximumFractionDigits: 2 });
function umur(lahir: string, kini: string) {
  const [a, b, c] = lahir.split("-").map(Number);
  const [x, y, z] = kini.split("-").map(Number);
  const n = Math.max(0, (x - a) * 12 + y - b - (z < c ? 1 : 0));
  return n < 24 ? `${n} bulan` : `${Math.floor(n / 12)} tahun ${n % 12} bulan`;
}

// Layar kader: pilih anak, tunggu alat, lihat hasilnya
export default function PanelKader({ anak, ukur: awal, hariIni }: { anak: Anak[]; ukur: Ukur[]; hariIni: string }) {
  const router = useRouter();
  const [cari, setCari] = useState("");
  const [pilih, setPilih] = useState("");
  const [daftarBaru, setDaftarBaru] = useState(false);
  const [menunggu, setMenunggu] = useState(false);
  const [baru, setBaru] = useState<Ukur[]>([]); // hasil yang belum ada di data dari server
  const [hapus, setHapus] = useState<string[]>([]);
  const [hasil, setHasil] = useState<Ukur | null>(null);
  const [galat, setGalat] = useState("");
  const [sibuk, setSibuk] = useState(false);

  const ukur = [...awal, ...baru.filter((b) => !awal.some((a) => a.id === b.id))].filter((u) => !hapus.includes(u.id));
  const a = anak.find((x) => x.id === pilih);
  const riwayat = ukur.filter((u) => u.anak === pilih);
  const sudah = new Set(ukur.filter((u) => u.tanggal === hariIni).map((u) => u.anak));
  const tampil = anak.filter((x) => x.nama.toLowerCase().includes(cari.trim().toLowerCase())).sort((p, q) => p.nama.localeCompare(q.nama));

  function terima(u: Ukur) {
    setBaru((l) => [...l, u]);
    setHasil(u);
    setMenunggu(false);
    router.refresh();
  }

  // Selama menunggu, tanyakan ke server tiap 2,5 detik apakah alat sudah mengirim
  useEffect(() => {
    if (!menunggu) return;
    let hidup = true;
    let jeda: ReturnType<typeof setTimeout>;
    const tanya = async () => {
      const h = await kirim({ aksi: "antre" });
      if (!hidup) return;
      if (h.ok && h.terakhir?.anak === pilih && !h.aktif) return terima(h.terakhir);
      if (h.ok && !h.aktif) {
        setMenunggu(false);
        setGalat("Waktu tunggu habis. Tekan Mulai timbang lagi.");
        return;
      }
      jeda = setTimeout(tanya, 2500);
    };
    jeda = setTimeout(tanya, 2500);
    return () => {
      hidup = false;
      clearTimeout(jeda);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menunggu, pilih]);

  async function batal() {
    if (menunggu) {
      setMenunggu(false);
      await kirim({ aksi: "batalPilih" });
    }
  }
  function ganti(id: string) {
    batal();
    setPilih(id);
    setHasil(null);
    setGalat("");
    setDaftarBaru(false);
  }
  async function mulai() {
    setGalat("");
    setHasil(null);
    setSibuk(true);
    const h = await kirim({ aksi: "pilihAnak", id: pilih });
    setSibuk(false);
    if (h.ok) setMenunggu(true);
    else setGalat(h.pesan ?? "Gagal memulai.");
  }
  async function hapusUkur(id: string) {
    setSibuk(true);
    const h = await kirim({ aksi: "hapusUkur", id });
    setSibuk(false);
    if (!h.ok) return setGalat(h.pesan ?? "Gagal menghapus.");
    setHapus((l) => [...l, id]);
    if (hasil?.id === id) setHasil(null);
    router.refresh();
  }

  const lalu = hasil && riwayat.filter((u) => u.id !== hasil.id).at(-1);

  return (
    <>
      <p className="flex flex-wrap items-baseline justify-between gap-3">
        <span>
          <b>{sudah.size}</b> dari <b>{anak.length}</b> anak sudah ditimbang hari ini, {tanggalPanjang(hariIni)}.
        </span>
        <button
          type="button"
          className="font-bold underline"
          onClick={async () => {
            await fetch("/api/masuk?kader", { method: "DELETE" });
            router.refresh();
          }}
        >
          Keluar
        </button>
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[20rem_1fr]">
        <aside className={a || daftarBaru ? "hidden lg:block" : ""}>
          <label className="font-bold">
            Cari nama anak
            <input type="search" value={cari} onChange={(e) => setCari(e.target.value)} className="isian" />
          </label>
          <button type="button" onClick={() => (ganti(""), setDaftarBaru(true))} className="tombol mt-3 w-full bg-kunyit">
            Daftarkan anak baru
          </button>
          <ul className="mt-4 grid max-h-[34rem] gap-2 overflow-y-auto">
            {tampil.map((x) => (
              <li key={x.id}>
                <button type="button" onClick={() => ganti(x.id)} aria-pressed={pilih === x.id} className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-xl px-4 py-2 text-left ${pilih === x.id ? "bg-biru text-white" : "bg-kertas"}`}>
                  <span>
                    <b className="block leading-tight">{x.nama}</b>
                    <span className="text-sm">{umur(x.lahir, hariIni)}</span>
                  </span>
                  {sudah.has(x.id) && <span className="rounded-lg bg-sawah px-2 py-1 text-sm font-bold text-tinta">Sudah</span>}
                </button>
              </li>
            ))}
            {anak.length === 0 && <li className="rounded-xl bg-kertas p-4">Belum ada anak terdaftar. Mulai dari tombol di atas.</li>}
          </ul>
        </aside>

        <section aria-live="polite" className={a || daftarBaru ? "" : "hidden lg:block"}>
          {(a || daftarBaru) && (
            <button type="button" onClick={() => ganti("")} className="mb-4 min-h-11 font-bold underline lg:hidden">
              Kembali ke daftar anak
            </button>
          )}
          {daftarBaru && (
            <FormAnak
              hariIni={hariIni}
              selesai={(id) => {
                setDaftarBaru(false);
                setCari("");
                router.refresh();
                setPilih(id);
              }}
            />
          )}
          {!a && !daftarBaru && <p className="grid h-full min-h-72 place-items-center rounded-3xl bg-[#e6f1cf] p-8 text-center text-xl">{pilih ? "Memuat..." : "Pilih nama anak untuk mulai menimbang."}</p>}
          {a && (
            <>
              <div className="rounded-3xl bg-[#e6f1cf] p-6 md:p-9">
                <h2 className="font-display text-4xl leading-tight md:text-5xl">{a.nama}</h2>
                <p className="mt-1 text-lg">
                  {a.kelamin === "P" ? "Perempuan" : "Laki-laki"}, {umur(a.lahir, hariIni)}
                </p>
                {menunggu ? (
                  <div className="mt-6 grid items-center gap-6 sm:grid-cols-[12rem_1fr]">
                    <AlatTimbang anak angka="..." className="w-40 sm:w-full" />
                    <div>
                      <p className="font-display text-3xl">Silakan naik ke timbangan</p>
                      <p className="mt-2 leading-relaxed">Menunggu alat mengirim berat dan tinggi. Halaman ini berubah sendiri.</p>
                      <button type="button" onClick={batal} className="tombol mt-5 bg-white">
                        Batal
                      </button>
                    </div>
                  </div>
                ) : hasil ? (
                  <div className="mt-6">
                    <dl className="grid grid-cols-2 gap-4">
                      <div>
                        <dt className="font-bold">Berat</dt>
                        <dd className="font-display text-5xl leading-tight md:text-7xl">{angka(hasil.berat)} kg</dd>
                      </div>
                      <div>
                        <dt className="font-bold">Tinggi</dt>
                        <dd className="font-display text-5xl leading-tight md:text-7xl">{hasil.tinggi ? `${angka(hasil.tinggi)} cm` : "-"}</dd>
                      </div>
                    </dl>
                    {!hasil.tinggi && (
                      <LengkapiPanjang
                        key={hasil.id}
                        ukur={hasil}
                        bayi={hasil.umur < 24}
                        selesai={(u) => {
                          setHapus((l) => [...l, hasil.id]);
                          terima(u);
                        }}
                      />
                    )}
                    {lalu && (
                      <p className="mt-4 text-lg">
                        {hasil.berat > lalu.berat ? "Naik" : hasil.berat < lalu.berat ? "Turun" : "Tetap"} {hasil.berat !== lalu.berat && `${angka(Math.abs(Math.round((hasil.berat - lalu.berat) * 100) / 100))} kg `}
                        dibanding {tanggalPanjang(lalu.tanggal)} ({angka(lalu.berat)} kg).
                      </p>
                    )}
                    <p className="mt-2 font-bold">Sudah tersimpan.</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" onClick={() => ganti("")} className="tombol bg-biru text-white">
                        Anak berikutnya
                      </button>
                      <button
                        type="button"
                        disabled={sibuk}
                        onClick={async () => {
                          await hapusUkur(hasil.id);
                          await mulai();
                        }}
                        className="tombol bg-white"
                      >
                        Salah, timbang ulang
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-wrap items-start gap-3">
                    <button type="button" onClick={mulai} disabled={sibuk} className="tombol min-h-14 bg-biru px-8 text-lg text-white">
                      {sibuk ? "Menyiapkan..." : "Mulai timbang"}
                    </button>
                    <IsiManual id={a.id} terima={terima} />
                  </div>
                )}
                {galat && (
                  <p role="alert" className="mt-4 rounded-xl bg-jambon px-4 py-3 font-semibold">
                    {galat}
                  </p>
                )}
              </div>

              {riwayat.length > 0 && (
                <>
                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <Grafik judul="Berat badan" satuan="kg" warna="#0d1a85" data={riwayat.map((u) => ({ tanggal: u.tanggal, nilai: u.berat }))} />
                    <Grafik judul="Tinggi badan" satuan="cm" warna="#c2415c" data={riwayat.map((u) => ({ tanggal: u.tanggal, nilai: u.tinggi }))} />
                  </div>
                  <p className="mt-4 text-sm">Grafik ini hanya catatan ukuran. Status gizi ditentukan bidan atau petugas puskesmas memakai buku KIA.</p>
                  <table className="mt-6 w-full text-left tabular-nums">
                    <thead>
                      <tr className="border-b-2 border-tinta">
                        <th className="py-2 pr-3">Tanggal</th>
                        <th className="py-2 pr-3">Umur</th>
                        <th className="py-2 pr-3">Berat</th>
                        <th className="py-2 pr-3">Tinggi</th>
                        <th>
                          <span className="sr-only">Hapus</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {riwayat
                        .slice()
                        .reverse()
                        .map((u) => (
                          <tr key={u.id} className="border-b border-tinta/15">
                            <td className="py-2 pr-3">{tanggalPanjang(u.tanggal)}</td>
                            <td className="py-2 pr-3">{u.umur} bln</td>
                            <td className="py-2 pr-3">{angka(u.berat)} kg</td>
                            <td className="py-2 pr-3">{u.tinggi ? `${angka(u.tinggi)} cm` : "-"}</td>
                            <td className="text-right">
                              <TombolHapus sibuk={sibuk} hapus={() => hapusUkur(u.id)} />
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}

function TombolHapus({ hapus, sibuk }: { hapus: () => void; sibuk: boolean }) {
  const [yakin, setYakin] = useState(false);
  return (
    <button type="button" disabled={sibuk} onClick={() => (yakin ? hapus() : setYakin(true))} onBlur={() => setYakin(false)} className={`min-h-11 rounded-lg px-2 font-bold ${yakin ? "bg-jambon" : "underline"}`}>
      {yakin ? "Ya, hapus" : "Hapus"}
    </button>
  );
}

// Bayi di bawah 24 bulan diukur berbaring, jadi panjangnya diketik kader setelah berat masuk dari alat
function LengkapiPanjang({ ukur, bayi, selesai }: { ukur: Ukur; bayi: boolean; selesai: (u: Ukur) => void }) {
  const [cm, setCm] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  return (
    <form
      className="mt-5 flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setSibuk(true);
        const h = await kirim({ aksi: "ukurManual", id: ukur.anak, berat: ukur.berat, tinggi: cm.replace(",", ".") });
        if (h.ok && h.ukur) {
          await kirim({ aksi: "hapusUkur", id: ukur.id });
          selesai(h.ukur);
        } else setGalat(h.pesan ?? "Gagal menyimpan.");
        setSibuk(false);
      }}
    >
      <label className="font-bold">
        {bayi ? "Panjang badan (cm), diukur berbaring" : "Tinggi badan (cm)"}
        <input required inputMode="decimal" value={cm} onChange={(e) => setCm(e.target.value)} placeholder="72,5" className="isian" />
      </label>
      <button disabled={sibuk} className="tombol bg-kunyit">
        {sibuk ? "Menyimpan..." : "Tambahkan"}
      </button>
      {galat && <p className="w-full font-semibold">{galat}</p>}
    </form>
  );
}

function IsiManual({ id, terima }: { id: string; terima: (u: Ukur) => void }) {
  const [buka, setBuka] = useState(false);
  const [berat, setBerat] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  const n = (s: string) => Number(s.replace(",", "."));

  if (!buka) {
    return (
      <button type="button" onClick={() => setBuka(true)} className="tombol min-h-14 bg-white">
        Isi manual
      </button>
    );
  }
  return (
    <form
      className="flex w-full flex-wrap items-end gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setSibuk(true);
        const h = await kirim({ aksi: "ukurManual", id, berat: n(berat), tinggi: n(tinggi) });
        setSibuk(false);
        if (h.ok && h.ukur) terima(h.ukur);
        else setGalat(h.pesan ?? "Gagal menyimpan.");
      }}
    >
      <label className="w-32 font-bold">
        Berat (kg)
        <input required inputMode="decimal" value={berat} onChange={(e) => setBerat(e.target.value)} placeholder="11,2" className="isian" />
      </label>
      <label className="w-32 font-bold">
        Tinggi (cm)
        <input inputMode="decimal" value={tinggi} onChange={(e) => setTinggi(e.target.value)} placeholder="84,5" className="isian" />
      </label>
      <button disabled={sibuk} className="tombol bg-kunyit">
        {sibuk ? "Menyimpan..." : "Simpan"}
      </button>
      {galat && <p className="w-full font-semibold">{galat}</p>}
    </form>
  );
}

function FormAnak({ hariIni, selesai }: { hariIni: string; selesai: (id: string) => void }) {
  const [nama, setNama] = useState("");
  const [lahir, setLahir] = useState("");
  const [kelamin, setKelamin] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  return (
    <form
      className="grid gap-5 rounded-3xl bg-kertas p-6 sm:grid-cols-2 md:p-9"
      onSubmit={async (e) => {
        e.preventDefault();
        setSibuk(true);
        const h = await kirim({ aksi: "simpanAnak", nama, lahir, kelamin });
        setSibuk(false);
        if (h.ok && h.id) selesai(h.id);
        else setGalat(h.pesan ?? "Gagal menyimpan.");
      }}
    >
      <h2 className="font-display text-3xl sm:col-span-2">Daftarkan anak</h2>
      <label className="font-bold sm:col-span-2">
        Nama anak
        <input required maxLength={80} value={nama} onChange={(e) => setNama(e.target.value)} className="isian" />
      </label>
      <label className="font-bold">
        Tanggal lahir
        <input required type="date" max={hariIni} value={lahir} onChange={(e) => setLahir(e.target.value)} className="isian" />
      </label>
      <label className="font-bold">
        Jenis kelamin
        <select required value={kelamin} onChange={(e) => setKelamin(e.target.value)} className="isian">
          <option value="" disabled>
            Pilih
          </option>
          <option value="L">Laki-laki</option>
          <option value="P">Perempuan</option>
        </select>
      </label>
      <p className="text-sm leading-relaxed sm:col-span-2">Minta izin orang tua sebelum mendaftarkan. Cukup nama dan tanggal lahir, tanpa NIK atau alamat.</p>
      <div className="sm:col-span-2">
        <button disabled={sibuk} className="tombol bg-biru text-white">
          {sibuk ? "Menyimpan..." : "Simpan anak"}
        </button>
        {galat && (
          <p role="alert" className="mt-3 rounded-xl bg-jambon px-4 py-3 font-semibold">
            {galat}
          </p>
        )}
      </div>
    </form>
  );
}
