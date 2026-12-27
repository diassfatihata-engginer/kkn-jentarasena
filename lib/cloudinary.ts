import "server-only";
import { createHash } from "crypto";

// Penyimpanan foto gratis. Cukup satu variabel: CLOUDINARY_URL=cloudinary://KUNCI:RAHASIA@NAMA
function akun() {
  const m = (process.env.CLOUDINARY_URL ?? "").trim().match(/cloudinary:\/\/(\w+):([\w-]+)@([\w-]+)/);
  return m && { kunci: m[1], rahasia: m[2], nama: m[3] };
}

function tandaTangan(isi: Record<string, string>, rahasia: string) {
  const teks = Object.keys(isi).sort().map((k) => `${k}=${isi[k]}`).join("&");
  return createHash("sha1").update(teks + rahasia).digest("hex");
}

export const adaCloudinary = () => Boolean(akun());

// Izin sementara (1 jam) supaya browser anggota bisa mengunggah langsung ke Cloudinary
export function izinUnggah() {
  const a = akun();
  if (!a) return null;
  const isi = { allowed_formats: "jpg", folder: "jentarasena", timestamp: String(Math.floor(Date.now() / 1000)) };
  return { url: `https://api.cloudinary.com/v1_1/${a.nama}/image/upload`, isi: { ...isi, api_key: a.kunci, signature: tandaTangan(isi, a.rahasia) } };
}

export const milikSendiri = (foto: string) => {
  const a = akun();
  return Boolean(a && foto.startsWith(`https://res.cloudinary.com/${a.nama}/image/upload/`) && /\/jentarasena\/[\w-]+\.jpg$/.test(foto));
};

export async function hapusFoto(foto: string) {
  const a = akun();
  const public_id = foto.match(/\/(jentarasena\/[\w-]+)\.\w+$/)?.[1];
  if (!a || !public_id || !milikSendiri(foto)) return;
  const isi = { invalidate: "true", public_id, timestamp: String(Math.floor(Date.now() / 1000)) };
  await fetch(`https://api.cloudinary.com/v1_1/${a.nama}/image/destroy`, {
    method: "POST",
    body: new URLSearchParams({ ...isi, api_key: a.kunci, signature: tandaTangan(isi, a.rahasia) }),
    signal: AbortSignal.timeout(10000),
  }).catch(() => {});
}
