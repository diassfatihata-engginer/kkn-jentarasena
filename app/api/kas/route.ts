// Menerima perubahan kas dari halaman /admin/kas (centang iuran, catat pengeluaran),
// memeriksa kata sandi, lalu meneruskannya ke Google Apps Script.

export const maxDuration = 30;

type Perubahan = { nama?: unknown; minggu?: unknown; nilai?: unknown };
type Isi = {
  passcode?: string;
  aksi?: string;
  perubahan?: Perubahan[];
  tanggal?: string;
  keterangan?: string;
  kategori?: string;
  nominal?: number;
};

const tolak = (pesan: string, status: number) => Response.json({ ok: false, pesan }, { status });
const formatTanggal = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: Request) {
  const sandi = process.env.UPLOAD_PASSCODE;
  const url = process.env.KAS_API_URL;
  if (!sandi || !url) return tolak("Server belum diatur (UPLOAD_PASSCODE / KAS_API_URL).", 500);

  let b: Isi;
  try {
    b = await req.json();
  } catch {
    return tolak("Permintaan tidak valid.", 400);
  }
  if (b.passcode !== sandi) return tolak("Kata sandi salah.", 401);

  let muatan: Record<string, unknown>;
  if (b.aksi === "bayar") {
    const daftar = Array.isArray(b.perubahan) ? b.perubahan : [];
    if (daftar.length === 0 || daftar.length > 300) return tolak("Tidak ada perubahan untuk disimpan.", 400);
    const bersih = [];
    for (const p of daftar) {
      if (typeof p.nama !== "string" || typeof p.minggu !== "string" || !formatTanggal.test(p.minggu)) {
        return tolak("Data perubahan tidak valid.", 400);
      }
      bersih.push({ nama: p.nama.slice(0, 40), minggu: p.minggu, nilai: p.nilai === true });
    }
    muatan = { aksi: "bayar", perubahan: bersih };
  } else if (b.aksi === "pengeluaran") {
    const nominal = Number(b.nominal);
    if (!b.keterangan || !(nominal > 0)) return tolak("Keterangan dan nominal wajib diisi.", 400);
    if (b.tanggal && !formatTanggal.test(b.tanggal)) return tolak("Format tanggal tidak valid.", 400);
    muatan = {
      aksi: "pengeluaran",
      tanggal: b.tanggal ?? "",
      keterangan: String(b.keterangan).slice(0, 150),
      kategori: String(b.kategori ?? "").slice(0, 40),
      nominal,
    };
  } else {
    return tolak("Aksi tidak dikenal.", 400);
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...muatan, token: sandi }),
    });
    const hasil = await res.json();
    return Response.json(hasil, { status: hasil.ok ? 200 : 502 });
  } catch {
    return tolak("Gagal menghubungi Google Apps Script. Pastikan sudah di-deploy dengan versi terbaru.", 502);
  }
}
