import { kirim } from "@/components/ruang/bersama";

// Foto dari HP dikecilkan supaya cepat diunggah
async function kecilkan(file: File, sisi: number): Promise<Blob> {
  let gambar: ImageBitmap;
  try {
    gambar = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`${file.name}: format tidak didukung browser ini. Ubah ke JPG dulu (foto iPhone biasanya HEIC).`);
  }
  const skala = Math.min(1, sisi / Math.max(gambar.width, gambar.height));
  const kanvas = document.createElement("canvas");
  kanvas.width = Math.round(gambar.width * skala);
  kanvas.height = Math.round(gambar.height * skala);
  const ctx = kanvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, kanvas.width, kanvas.height);
  ctx.drawImage(gambar, 0, 0, kanvas.width, kanvas.height);
  gambar.close();
  return new Promise((ya, tidak) => kanvas.toBlob((b) => (b ? ya(b) : tidak(new Error("Foto gagal diproses."))), "image/jpeg", 0.84));
}

const keBase64 = (b: Blob) =>
  new Promise<string>((ya, tidak) => {
    const r = new FileReader();
    r.onload = () => ya(String(r.result).split(",")[1]);
    r.onerror = () => tidak(new Error("Foto gagal dibaca."));
    r.readAsDataURL(b);
  });

export type Cloudinary = { url: string; isi: Record<string, string> } | null;

export async function unggahSatu(file: File, cl: Cloudinary, sisi = 1600): Promise<string> {
  const blob = await kecilkan(file, sisi);
  if (cl) {
    const f = new FormData();
    f.append("file", blob, "foto.jpg");
    Object.entries(cl.isi).forEach(([k, v]) => f.append(k, v));
    const h = await (await fetch(cl.url, { method: "POST", body: f })).json();
    if (!h.secure_url) throw new Error(`Cloudinary menolak foto: ${h.error?.message ?? "periksa CLOUDINARY_URL"}`);
    return h.secure_url;
  }
  const h = await kirim({ aksi: "fotoDrive", dataBase64: await keBase64(blob), namaFile: file.name.replace(/\.[^.]+$/, "") + ".jpg" });
  if (!h.ok) throw new Error(h.pesan ?? "Foto gagal diunggah.");
  return String(h.foto);
}
