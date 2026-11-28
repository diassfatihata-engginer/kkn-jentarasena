// Menerima unggahan foto dari halaman /dokumentasi/upload,
// memeriksa kata sandi, lalu meneruskannya ke Google Apps Script.

export const maxDuration = 30;

type Isi = {
  passcode?: string;
  dataBase64?: string;
  mime?: string;
  namaFile?: string;
  tanggal?: string;
  judul?: string;
  caption?: string;
  proker?: string;
  oleh?: string;
};

const tolak = (pesan: string, status: number) => Response.json({ ok: false, pesan }, { status });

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
  if (!b.dataBase64 || typeof b.dataBase64 !== "string") return tolak("Foto kosong.", 400);
  if (b.dataBase64.length > 4_000_000) return tolak("Ukuran foto terlalu besar.", 413);
  if (!b.mime || !b.mime.startsWith("image/")) return tolak("File harus berupa gambar.", 400);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        aksi: "upload",
        token: sandi,
        dataBase64: b.dataBase64,
        mime: b.mime,
        namaFile: String(b.namaFile ?? "foto.jpg").slice(0, 80),
        tanggal: String(b.tanggal ?? "").slice(0, 10),
        judul: String(b.judul ?? "").slice(0, 120),
        caption: String(b.caption ?? "").slice(0, 400),
        proker: String(b.proker ?? "").slice(0, 120),
        oleh: String(b.oleh ?? "").slice(0, 60),
      }),
    });
    const hasil = await res.json();
    return Response.json(hasil, { status: hasil.ok ? 200 : 502 });
  } catch {
    return tolak("Gagal menghubungi Google Apps Script. Pastikan sudah di-deploy dengan versi terbaru.", 502);
  }
}
