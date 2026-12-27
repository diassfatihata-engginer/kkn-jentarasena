import type { Proker } from "@/data/proker";

const titik = { Perencanaan: "bg-kunyit", Berjalan: "bg-biru", Selesai: "bg-sawah" };

// Daftar proker berbentuk baris. Klik satu baris untuk membuka rinciannya.
export default function DaftarProker({ daftar }: { daftar: Proker[] }) {
  return (
    <ul className="border-t-2 border-tinta">
      {daftar.map((p) => (
        <li key={p.nama} className="border-b-2 border-tinta">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4 marker:hidden hover:bg-kertas [&::-webkit-details-marker]:hidden">
              <span className="flex-1">
                <span className="font-display block text-2xl leading-tight">{p.nama}</span>
                <span className="mt-1 flex items-center gap-2 text-sm">
                  <span className={`size-2.5 rounded-full ${titik[p.status]}`} />
                  {p.status}
                  {p.progres > 0 && ` ${p.progres}%`}
                </span>
              </span>
              <svg viewBox="0 0 20 20" aria-hidden="true" className="mr-2 size-6 shrink-0 transition-[rotate] group-open:rotate-45">
                <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="max-w-2xl pb-6">
              <p className="leading-relaxed">{p.deskripsi}</p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt className="font-bold">Bidang</dt>
                <dd>{p.kategori}</dd>
                <dt className="font-bold">Untuk</dt>
                <dd>{p.sasaran}</dd>
                <dt className="font-bold">Penanggung jawab</dt>
                <dd>{p.pic}</dd>
              </dl>
              {p.progres > 0 && (
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-kertas">
                  <div className="h-full bg-sawah" style={{ width: `${p.progres}%` }} />
                </div>
              )}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
