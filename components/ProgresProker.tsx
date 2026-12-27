import type { Proker } from "@/data/proker";
import type { Riwayat } from "@/lib/sheet";
import { tanggalPanjang } from "@/lib/format";

const warna = { Perencanaan: "bg-kunyit", Berjalan: "bg-biru", Selesai: "bg-sawah" };

// Perkembangan tiap program, dengan catatan dari waktu ke waktu
export default function ProgresProker({ proker, riwayat, ringkas = false }: { proker: Proker[]; riwayat: Riwayat[]; ringkas?: boolean }) {
  const catatan = (nama: string) => riwayat.filter((r) => r.proker.toUpperCase() === nama.toUpperCase()).reverse();
  const urut = [...proker].sort((a, b) => (a.status === "Selesai" ? 1 : 0) - (b.status === "Selesai" ? 1 : 0) || b.progres - a.progres);

  // Program yang belum ada kabarnya cukup disebut namanya, supaya yang berjalan mudah dilihat
  const adaKabar = urut.filter((p) => p.progres > 0 || catatan(p.nama).length > 0);
  const belum = urut.filter((p) => !adaKabar.includes(p));
  const tampil = ringkas ? urut.slice(0, 5) : adaKabar;

  return (
    <div>
      <ul className={tampil.length ? "border-t-2 border-tinta" : ""}>
        {tampil.map((p) => {
          const c = catatan(p.nama);
          return (
            <li key={p.nama} className="border-b-2 border-tinta py-5">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-display text-2xl leading-tight">{p.nama}</h3>
                <span className="font-display text-2xl tabular-nums">{p.progres}%</span>
              </div>
              <div
                className="mt-3 h-3 overflow-hidden rounded-full bg-kertas"
                role="progressbar"
                aria-valuenow={p.progres}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={p.nama}
              >
                <div className={`h-full rounded-full ${warna[p.status]}`} style={{ width: `${p.progres}%` }} />
              </div>
              <p className="mt-3 leading-relaxed">
                <b>{p.status}.</b> {c[0]?.catatan || ""}
                {c[0]?.tanggal && <span className="block text-sm">Diperbarui {tanggalPanjang(c[0].tanggal)}</span>}
              </p>
              {!ringkas && c.length > 1 && (
                <details className="mt-2">
                  <summary className="min-h-8 cursor-pointer font-bold underline underline-offset-4">Lihat {c.length - 1} kabar sebelumnya</summary>
                  <ol className="mt-4 space-y-4 border-l-4 border-kertas pl-5">
                    {c.slice(1).map((r, i) => (
                      <li key={i}>
                        <span className="text-sm">
                          {r.tanggal && tanggalPanjang(r.tanggal)}, {r.progres}%
                        </span>
                        <span className="block">{r.catatan || r.status}</span>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
            </li>
          );
        })}
      </ul>
      {!ringkas && belum.length > 0 && (
        <div className={tampil.length ? "mt-10" : ""}>
          <h3 className="font-display text-2xl">Masih direncanakan</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {belum.map((p) => (
              <li key={p.nama} className="rounded-xl bg-kertas px-4 py-2 font-semibold">
                {p.nama}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
