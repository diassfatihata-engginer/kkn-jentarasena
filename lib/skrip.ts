import "server-only";

// Satu-satunya tempat website berbicara dengan Google Apps Script.
// Alamatnya diatur di KAS_API_URL (.env.local di laptop, Environment Variables di Vercel).

export type Jawaban = Record<string, unknown> & { ok?: boolean; pesan?: string; kode?: string };

export const TAG = "sheet";
export const alamatSkrip = () => (process.env.KAS_API_URL ?? "").trim().replace(/^["']|["']$/g, "");

async function bacaJawaban(res: Response): Promise<Jawaban> {
  const teks = await res.text();
  try {
    return JSON.parse(teks) as Jawaban;
  } catch {
    // Google membalas halaman HTML (login atau error), bukan data
    if (/accounts\.google\.com|sign in|login/i.test(res.url + teks.slice(0, 4000))) {
      return { ok: false, pesan: "Google meminta login. Di Apps Script, atur deployment: Yang memiliki akses = Siapa saja." };
    }
    return { ok: false, pesan: "Apps Script membalas error. Pastikan KAS_API_URL benar (berakhiran /exec) dan versi terbaru sudah di-deploy." };
  }
}

export async function bacaSkrip(parameter = ""): Promise<Jawaban> {
  const url = alamatSkrip();
  if (!url) return { ok: false, pesan: "KAS_API_URL belum diisi di Environment Variables." };
  // Data disimpan 60 detik supaya halaman cepat dibuka banyak warga sekaligus.
  // Kalau gagal, dicoba sekali lagi langsung ke Google.
  for (let percobaan = 1; ; percobaan++) {
    try {
      const res = await fetch(url + parameter, {
        ...(percobaan === 1 ? { next: { revalidate: 60, tags: [TAG] } } : { cache: "no-store" as const }),
        signal: AbortSignal.timeout(20000),
      });
      const jawaban = await bacaJawaban(res);
      if (jawaban.ok !== false || percobaan === 2) return jawaban;
    } catch {
      if (percobaan === 2) return { ok: false, pesan: "Google Spreadsheet tidak menjawab. Coba segarkan halaman." };
    }
  }
}

export async function kirimSkrip(muatan: Record<string, unknown>): Promise<Jawaban> {
  const url = alamatSkrip();
  if (!url) return { ok: false, pesan: "KAS_API_URL belum diisi di Environment Variables. Isi, lalu Redeploy." };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(muatan),
      cache: "no-store",
      signal: AbortSignal.timeout(50000),
    });
    return await bacaJawaban(res);
  } catch {
    // Permintaan simpan tidak diulang otomatis, supaya data tidak tercatat dua kali
    return { ok: false, pesan: "Google tidak menjawab tepat waktu. Segarkan halaman dulu sebelum menyimpan ulang, karena data mungkin sudah masuk." };
  }
}
