// Pintu masuk data dari alat timbangan (ESP32).
// Alat mengirim: { "kunci": "alat-...", "berat": 11.2, "tinggi": 84.5 }
// Data dicatat untuk anak yang sedang dipilih kader. Alat tidak mengirim dan tidak menerima nama anak.
import { kirimSkrip } from "@/lib/skrip";

export const maxDuration = 60;

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const berat = Number(b?.berat);
  if (!b || typeof b.kunci !== "string" || !Number.isFinite(berat)) {
    return Response.json({ ok: false, kode: "FORMAT_SALAH", pesan: "Kirim kunci, berat, dan tinggi." }, { status: 400 });
  }
  const h = await kirimSkrip({ aksi: "ukur", kunci: b.kunci.slice(0, 80), berat, tinggi: Number(b.tinggi) || 0 });
  const status = h.ok ? 200 : h.kode === "KUNCI_SALAH" ? 401 : h.kode === "TERKUNCI" ? 429 : h.kode === "BELUM_PILIH" ? 409 : 422;
  return Response.json({ ok: Boolean(h.ok), kode: h.kode ?? "", pesan: h.pesan ?? "" }, { status });
}
