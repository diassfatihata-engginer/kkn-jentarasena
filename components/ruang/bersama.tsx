"use client";

export type Hasil = { ok: boolean; pesan?: string } & Record<string, unknown>;
export type Kirim = (muatan: Record<string, unknown>) => Promise<Hasil>;

export const kirim: Kirim = async (muatan) => {
  try {
    const res = await fetch("/api/kelola", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(muatan),
    });
    if (res.status === 401) location.reload(); // tiket habis, kembali ke halaman masuk
    return (await res.json()) as Hasil;
  } catch {
    return { ok: false, pesan: "Internet terputus atau server tidak menjawab. Coba lagi." };
  }
};

export function Info({ hasil }: { hasil: Hasil | null }) {
  if (!hasil) return null;
  return (
    <p role="status" className={`mt-4 rounded-xl px-4 py-3 font-semibold ${hasil.ok ? "bg-sawah" : "bg-jambon"}`}>
      {hasil.pesan}
    </p>
  );
}
