// Mengambil data dari Google Spreadsheet lewat Google Apps Script.
// Alamatnya diatur di KAS_API_URL (file .env.local dan Environment Variables di Vercel).

export type Kas = {
  nominal: number; // iuran per anggota per minggu
  minggu: string[]; // contoh: "2026-11-27"
  anggota: { nama: string; bayar: boolean[] }[];
  pengeluaran: { tanggal: string; keterangan: string; kategori: string; nominal: number }[];
};

export type Jam = {
  target: number;
  anggota: { nama: string; total: number }[];
  logbook: { tanggal: string; kegiatan: string; proker: string; durasi: number; hadir: number }[];
};

export type Foto = {
  tanggal: string;
  judul: string;
  caption: string;
  proker: string;
  fotoId: string;
  oleh: string;
};

export type DataSheet = {
  diperbarui: string;
  kas: Kas;
  jam: Jam;
  dokumentasi: Foto[];
};

// Mengubah tanggal dalam bentuk apa pun (contoh: "Fri Nov 27 2026 15:00:00 GMT+0700")
// menjadi "2026-11-27" (zona WIB), supaya tampilan tanggal selalu benar.
function rapikanTanggal(s: string): string {
  if (!s || /^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
}

function rapikan(d: DataSheet): DataSheet {
  return {
    ...d,
    kas: {
      ...d.kas,
      minggu: d.kas.minggu.map(rapikanTanggal),
      pengeluaran: d.kas.pengeluaran.map((p) => ({ ...p, tanggal: rapikanTanggal(p.tanggal) })),
    },
    jam: { ...d.jam, logbook: d.jam.logbook.map((l) => ({ ...l, tanggal: rapikanTanggal(l.tanggal) })) },
    dokumentasi: d.dokumentasi.map((f) => ({ ...f, tanggal: rapikanTanggal(f.tanggal) })),
  };
}

export async function ambilData(): Promise<{ ok: true; data: DataSheet } | { ok: false; pesan: string }> {
  const url = process.env.KAS_API_URL;
  if (!url) return { ok: false, pesan: "Alamat Spreadsheet belum diatur (KAS_API_URL)." };
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("gagal");
    const data = (await res.json()) as DataSheet;
    if (!data.kas || !data.jam || !Array.isArray(data.dokumentasi)) throw new Error("format");
    return { ok: true, data: rapikan(data) };
  } catch {
    return {
      ok: false,
      pesan:
        "Data belum bisa dimuat. Coba lagi beberapa saat lagi (atau pastikan kode Apps Script versi terbaru sudah di-deploy).",
    };
  }
}

// "ADIT" -> "Adit"
export const judul = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

export const tanggalPendek = (s: string) =>
  new Date(`${s}T00:00:00+07:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Jakarta",
  });

export const tanggalPanjang = (s: string) =>
  new Date(`${s}T00:00:00+07:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });

export const rupiah = (n: number) =>
  (n < 0 ? "-Rp" : "Rp") + Math.abs(Math.round(n)).toLocaleString("id-ID");

export const urlFoto = (id: string, lebar = 800) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${lebar}`;
