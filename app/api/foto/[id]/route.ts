// Menampilkan foto dari Google Drive lewat website sendiri, lalu menyimpannya di cache Vercel.
// Kalau Drive menolak (misalnya akun kampus melarang berbagi), foto diambil lewat Apps Script.
import { bacaSkrip } from "@/lib/skrip";

export const maxDuration = 60;

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[-\w]{20,100}$/.test(id)) return new Response("Foto tidak ditemukan", { status: 404 });
  const diminta = Number(new URL(req.url).searchParams.get("w"));
  const lebar = [1600, 2600].includes(diminta) ? diminta : 800;

  const kirim = (isi: ArrayBuffer | Uint8Array<ArrayBuffer>, mime: string) =>
    new Response(isi, {
      headers: {
        "Content-Type": mime,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    });
  const mimeAman = (m: string | null) => (/^image\/(jpeg|png|webp|gif)/.test(m ?? "") ? (m as string) : null);

  try {
    const res = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w${lebar}`, {
      signal: AbortSignal.timeout(8000),
    });
    const mime = mimeAman(res.headers.get("content-type"));
    if (res.ok && mime) return kirim(await res.arrayBuffer(), mime);
  } catch {
    // lanjut ke cara kedua
  }

  const cadangan = await bacaSkrip(`?foto=${id}`);
  const mime = mimeAman(String(cadangan.mime ?? ""));
  if (cadangan.ok && mime && typeof cadangan.dataBase64 === "string") {
    return kirim(new Uint8Array(Buffer.from(cadangan.dataBase64, "base64")), mime);
  }
  return new Response("Foto tidak ditemukan", { status: 404, headers: { "Cache-Control": "no-store" } });
}
