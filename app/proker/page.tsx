import { proker } from "@/data/proker";
import ProkerCard from "@/components/ProkerCard";

export default function ProkerPage() {
  const utama = proker.filter((p) => p.jenis === "Utama");
  const prodi = proker.filter((p) => p.jenis === "Prodi");

  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="inline-block rounded-full bg-pistachio px-4 py-1 text-sm font-semibold text-white">
        Program Kerja
      </p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">Apa yang Kami Kerjakan</h1>
      <p className="mt-3 max-w-2xl text-lg">
        Rancangan program kerja ini masih dapat menyesuaikan hasil observasi dan kebutuhan warga di lokasi
        pengabdian.
      </p>

      <h2 className="font-display mt-12 text-3xl font-extrabold">Program Kerja Utama</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {utama.map((p) => (
          <ProkerCard key={p.nama} p={p} />
        ))}
      </div>

      <h2 className="font-display mt-14 text-3xl font-extrabold">Program Prodi</h2>
      <p className="mt-2 max-w-2xl text-sm">
        Program yang dirancang tiap program studi sesuai bidang keilmuannya.
      </p>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {prodi.map((p) => (
          <ProkerCard key={p.nama} p={p} />
        ))}
      </div>
    </main>
  );
}
