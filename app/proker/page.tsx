import { proker } from "@/data/proker";

const warnaStatus = {
  Perencanaan: "bg-orange",
  Berjalan: "bg-sky",
  Selesai: "bg-pistachio text-white",
};

export default function ProkerPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="inline-block rounded-full bg-pistachio px-4 py-1 text-sm font-semibold text-white">
        Program Kerja
      </p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">
        Apa yang Kami Kerjakan
      </h1>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {proker.map((p) => (
          <article key={p.nama} className="rounded-3xl border-2 border-ocean bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold">
                {p.kategori}
              </span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${warnaStatus[p.status]}`}>
                {p.status}
              </span>
            </div>
            <h2 className="font-display mt-4 text-2xl font-bold">{p.nama}</h2>
            <p className="mt-2 text-sm">{p.deskripsi}</p>
            <p className="mt-3 text-sm">
              <span className="font-semibold">PIC:</span> {p.pic}
            </p>
            <div className="mt-4">
              <div className="flex justify-between text-xs font-semibold">
                <span>Progres</span>
                <span>{p.progres}%</span>
              </div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-butter">
                <div className="h-full rounded-full bg-blush" style={{ width: `${p.progres}%` }} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}