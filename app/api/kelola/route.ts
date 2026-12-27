// Menerima semua isian dari Ruang anggota, merapikannya, lalu meneruskannya ke Google Apps Script.
// Hak akses (anggota atau bendahara) diperiksa oleh Apps Script lewat tiket.
import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";
import { kirimSkrip, TAG } from "@/lib/skrip";
import { isianKarya, type RuangKarya } from "@/lib/karya";
import { hapusFoto, izinUnggah, milikSendiri } from "@/lib/cloudinary";

export const maxDuration = 60;

const tolak = (pesan: string, status = 400) => Response.json({ ok: false, pesan }, { status });
const teks = (v: unknown, maks: number) => String(v ?? "").trim().slice(0, maks);
const TANGGAL = /^\d{4}-\d{2}-\d{2}$/;
const JAM = /^\d{2}:\d{2}$/;
const ID_DRIVE = /^[-\w]{20,100}$/;

export async function POST(req: Request) {
  const tiket = (await cookies()).get("tiket")?.value;
  if (!tiket) return tolak("Sesi sudah berakhir. Masuk lagi.", 401);

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return tolak("Permintaan tidak valid.");
  }
  if (b.tanggal && !TANGGAL.test(String(b.tanggal))) return tolak("Format tanggal tidak valid.");
  const kirim = (muatan: Record<string, unknown>) => kirimSkrip({ aksi: b.aksi, tanggal: b.tanggal, ...muatan, tiket });

  let hasil;
  switch (b.aksi) {
    case "cek":
      return Response.json(await kirim({}));
    case "izin": {
      const h = await kirim({});
      return Response.json(h.ok ? { ok: true, cloudinary: izinUnggah() } : h, { status: h.ok ? 200 : 401 });
    }
    case "fotoDrive": {
      const isi = b.dataBase64;
      if (typeof isi !== "string" || !isi) return tolak("Foto kosong.");
      if (isi.length > 4_000_000) return tolak("Ukuran foto terlalu besar.", 413);
      return Response.json(await kirim({ dataBase64: isi, namaFile: teks(b.namaFile, 80) || "foto.jpg" }));
    }
    case "posting": {
      const foto = (Array.isArray(b.foto) ? b.foto : []).map(String).slice(0, 10);
      if (!foto.length || !foto.every((f) => ID_DRIVE.test(f) || milikSendiri(f))) return tolak("Foto tidak valid.");
      hasil = await kirim({ foto, judul: teks(b.judul, 120), caption: teks(b.caption, 2000), proker: teks(b.proker, 120), oleh: teks(b.oleh, 60) });
      break;
    }
    case "hapusPosting": {
      hasil = await kirim({ foto: teks(b.foto, 400) });
      if (hasil.ok && Array.isArray(hasil.foto)) await Promise.all(hasil.foto.map((f) => hapusFoto(String(f))));
      break;
    }
    case "simpanKarya": {
      const ruang = String(b.ruang) as RuangKarya;
      if (!(ruang in isianKarya)) return tolak("Ruang tidak dikenal.");
      if (!teks(b.judul, 1)) return tolak("Judul wajib diisi.");
      const gambar = (Array.isArray(b.gambar) ? b.gambar : []).map(String).slice(0, 10);
      if (!gambar.every((f) => ID_DRIVE.test(f) || milikSendiri(f))) return tolak("Gambar tidak valid.");
      hasil = await kirim({
        id: teks(b.id, 20),
        ruang,
        golongan: teks(b.golongan, 60),
        judul: teks(b.judul, 120),
        isi: teks(b.isi, 6000),
        tambahan: teks(b.tambahan, 6000),
        gambar,
        status: teks(b.status, 40),
        oleh: teks(b.oleh, 60),
      });
      if (hasil.ok && Array.isArray(hasil.foto)) await Promise.all(hasil.foto.map((f) => hapusFoto(String(f))));
      break;
    }
    case "hapusKarya": {
      hasil = await kirim({ id: teks(b.id, 20) });
      if (hasil.ok && Array.isArray(hasil.foto)) await Promise.all(hasil.foto.map((f) => hapusFoto(String(f))));
      break;
    }
    case "proker": {
      const progres = Number(b.progres);
      if (!(progres >= 0 && progres <= 100)) return tolak("Progres harus 0 sampai 100.");
      hasil = await kirim({ nama: teks(b.nama, 120), status: teks(b.status, 20), progres, catatan: teks(b.catatan, 500), oleh: teks(b.oleh, 60) });
      break;
    }
    case "jam": {
      const hadir = Array.isArray(b.hadir) ? b.hadir.slice(0, 50).map((n) => teks(n, 40)) : [];
      if (!teks(b.kegiatan, 1)) return tolak("Isi nama kegiatan.");
      if (!JAM.test(String(b.mulai)) || !JAM.test(String(b.selesai))) return tolak("Isi jam mulai dan selesai.");
      if (!hadir.length) return tolak("Pilih minimal satu anggota yang hadir.");
      hasil = await kirim({ kegiatan: teks(b.kegiatan, 150), proker: teks(b.proker, 120), mulai: b.mulai, selesai: b.selesai, hadir });
      break;
    }
    case "bayar": {
      const daftar = Array.isArray(b.perubahan) ? b.perubahan : [];
      if (!daftar.length || daftar.length > 400) return tolak("Belum ada perubahan untuk disimpan.");
      hasil = await kirim({ perubahan: daftar.map((p) => ({ nama: teks(p?.nama, 40), minggu: teks(p?.minggu, 10), nilai: p?.nilai === true })) });
      break;
    }
    case "pengeluaran": {
      const nominal = Number(b.nominal);
      if (!teks(b.keterangan, 1) || !(nominal > 0)) return tolak("Isi keterangan dan jumlah.");
      hasil = await kirim({ keterangan: teks(b.keterangan, 150), kategori: teks(b.kategori, 40), nominal });
      break;
    }
    default:
      return tolak("Aksi tidak dikenal.");
  }
  if (hasil.ok) revalidateTag(TAG, { expire: 0 }); // halaman publik langsung memakai data baru
  return Response.json(hasil, { status: hasil.ok ? 200 : hasil.kode === "MASUK_LAGI" ? 401 : 502 });
}
