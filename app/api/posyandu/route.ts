// Dipakai halaman kader posyandu. Hak akses diperiksa Apps Script lewat tiket kader.
import { cookies } from "next/headers";
import { kirimSkrip } from "@/lib/skrip";

export const maxDuration = 60;

const AKSI = ["posyandu", "antre", "pilihAnak", "batalPilih", "simpanAnak", "ukurManual", "hapusUkur"];

export async function POST(req: Request) {
  const tiket = (await cookies()).get("tiketKader")?.value;
  if (!tiket) return Response.json({ ok: false, pesan: "Sesi sudah berakhir. Masuk lagi." }, { status: 401 });
  const b = await req.json().catch(() => null);
  if (!b || !AKSI.includes(b.aksi)) return Response.json({ ok: false, pesan: "Permintaan tidak valid." }, { status: 400 });
  if (b.aksi === "simpanAnak" && !["L", "P"].includes(b.kelamin)) return Response.json({ ok: false, pesan: "Pilih jenis kelamin." }, { status: 400 });
  const teks = (v: unknown, maks: number) => String(v ?? "").trim().slice(0, maks);
  const h = await kirimSkrip({
    aksi: b.aksi,
    tiket,
    id: teks(b.id, 20),
    nama: teks(b.nama, 80),
    lahir: teks(b.lahir, 10),
    kelamin: b.kelamin === "P" ? "P" : "L",
    berat: Number(b.berat) || 0,
    tinggi: Number(b.tinggi) || 0,
  });
  return Response.json(h, { status: h.ok ? 200 : h.kode === "MASUK_LAGI" ? 401 : 422, headers: { "Cache-Control": "no-store" } });
}
