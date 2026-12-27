import { cookies } from "next/headers";
import { kirimSkrip } from "@/lib/skrip";

export const maxDuration = 60;

// Kata sandi diperiksa oleh Apps Script (tab Pengaturan). Browser hanya menyimpan tiket, bukan kata sandinya.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const h = await kirimSkrip({ aksi: "masuk", sandi: String(b?.sandi ?? "").slice(0, 200) });
  if (h.ok && typeof h.tiket === "string") {
    (await cookies()).set(h.peran === "kader" ? "tiketKader" : "tiket", h.tiket, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" && !new URL(req.url).hostname.includes("localhost"),
      sameSite: "strict",
      path: "/",
      maxAge: 14 * 24 * 3600,
    });
    return Response.json({ ok: true, peran: h.peran });
  }
  const dikenal = h.kode === "SANDI_SALAH" || h.kode === "TERKUNCI" || /KAS_API_URL|Google|Apps Script membalas|Pengaturan/.test(h.pesan ?? "");
  const pesan = dikenal ? h.pesan : "Kode Apps Script masih versi lama. Tempel kode versi 7, jalankan siapkan, lalu deploy versi baru.";
  return Response.json({ ok: false, pesan }, { status: 401 });
}

export async function DELETE(req: Request) {
  (await cookies()).delete(new URL(req.url).searchParams.has("kader") ? "tiketKader" : "tiket");
  return Response.json({ ok: true });
}
