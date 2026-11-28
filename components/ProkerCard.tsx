import type { Proker } from "@/data/proker";
import StatusBadge from "@/components/StatusBadge";

export default function ProkerCard({ p }: { p: Proker }) {
  return (
    <article className="flex flex-col rounded-3xl border-2 border-ocean bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold">{p.kategori}</span>
        <StatusBadge status={p.status} />
      </div>
      <h3 className="font-display mt-4 text-xl font-bold">{p.nama}</h3>
      <p className="mt-2 text-sm">{p.deskripsi}</p>
      <dl className="mt-3 space-y-1 text-sm">
        <div className="flex gap-2">
          <dt className="font-semibold">Sasaran:</dt>
          <dd>{p.sasaran}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-semibold">PIC:</dt>
          <dd>{p.pic}</dd>
        </div>
      </dl>
      <div className="mt-auto pt-4">
        <div className="flex justify-between text-xs font-semibold">
          <span>Progres</span>
          <span>{p.progres}%</span>
        </div>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-butter">
          <div className="h-full rounded-full bg-blush" style={{ width: `${p.progres}%` }} />
        </div>
      </div>
    </article>
  );
}
