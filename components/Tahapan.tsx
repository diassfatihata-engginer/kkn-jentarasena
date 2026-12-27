import { kelompok, type StatusTahap } from "@/data/kelompok";

const gaya: Record<StatusTahap, { kelas: string; label: string }> = {
  selesai: { kelas: "bg-sawah", label: "Selesai" },
  berjalan: { kelas: "bg-kunyit", label: "Sedang berjalan" },
  akan: { kelas: "bg-kertas", label: "Berikutnya" },
};

// Enam tahap pengabdian sebagai satu jalur yang terisi warnanya
export default function Tahapan() {
  return (
    <ol className="mt-8 grid overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-6">
      {kelompok.tahapan.map((t) => (
        <li key={t.judul} className={`flex flex-col p-5 lg:min-h-60 ${gaya[t.status].kelas}`}>
          <span className="text-sm font-semibold">{gaya[t.status].label}</span>
          <span className="font-display mt-2 text-xl leading-tight lg:mt-auto">{t.judul}</span>
          <span className="mt-2 text-sm leading-snug">{t.ket}</span>
        </li>
      ))}
    </ol>
  );
}
