import type { Kas } from "@/lib/sheet";
import { judul, rupiah, tanggalPanjang, tanggalPendek } from "@/lib/format";

export default function RingkasanKas({ kas, hariIni }: { kas: Kas; hariIni: string }) {
  // Hanya minggu yang sudah tiba yang ditampilkan
  const idx = kas.minggu.map((m, i) => (m <= hariIni ? i : -1)).filter((i) => i >= 0);

  const masuk = kas.anggota.reduce((s, a) => s + a.bayar.reduce((n, b, i) => n + (b ? kas.tarif[i] : 0), 0), 0);
  const keluar = kas.pengeluaran.reduce((s, p) => s + p.nominal, 0);
  const target = kas.anggota.length * idx.reduce((s, i) => s + kas.tarif[i], 0);
  const kurang = (a: Kas["anggota"][number]) => idx.reduce((s, i) => s + (a.bayar[i] ? 0 : kas.tarif[i]), 0);
  // Jumat terdekat, dan kapan nominalnya berubah
  const nanti = kas.minggu.findIndex((m) => m >= hariIni);
  const dekat = nanti < 0 ? kas.minggu.length - 1 : nanti;
  const berubah = kas.tarif.findIndex((t, i) => i > dekat && t !== kas.tarif[dekat]);
  const persen = target > 0 ? Math.min(100, Math.round((masuk / target) * 100)) : 0;

  return (
    <>
      <section className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="text-lg font-semibold">Saldo saat ini</p>
          <p className="font-display text-6xl leading-none break-words md:text-8xl">{rupiah(masuk - keluar)}</p>
        </div>
        <dl className="border-t-2 border-tinta">
          <div className="flex justify-between gap-4 border-b-2 border-tinta py-3">
            <dt className="font-semibold">Uang masuk</dt>
            <dd className="font-display text-2xl">{rupiah(masuk)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b-2 border-tinta py-3">
            <dt className="font-semibold">Uang keluar</dt>
            <dd className="font-display text-2xl">{rupiah(keluar)}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-16">
        <h2 className="judul-bagian">Iuran mingguan</h2>
        <p className="mt-3">
          Jumat, {tanggalPanjang(kas.minggu[dekat])}: {rupiah(kas.tarif[dekat])} per orang.
          {berubah > 0 && ` Mulai ${tanggalPanjang(kas.minggu[berubah])} menjadi ${rupiah(kas.tarif[berubah])}.`} Terkumpul {persen}% dari{" "}
          {rupiah(target)} yang seharusnya masuk sampai hari ini.
        </p>
        <div className="mt-4 h-4 overflow-hidden rounded-full bg-kertas">
          <div className="h-full bg-sawah" style={{ width: `${persen}%` }} />
        </div>
        {idx.length === 0 ? (
          <p className="mt-6">Iuran pertama dimulai {kas.minggu[0] ? tanggalPanjang(kas.minggu[0]) : "nanti"}.</p>
        ) : (
          <div className="relative mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b-2 border-tinta">
                  <th className="sticky left-0 bg-latar py-3 pr-4">Nama</th>
                  {idx.map((i) => (
                    <th key={i} className="px-3 py-3 text-center whitespace-nowrap">
                      {tanggalPendek(kas.minggu[i])}
                      <span className="block text-xs font-medium">{rupiah(kas.tarif[i])}</span>
                    </th>
                  ))}
                  <th className="py-3 pl-3 text-right">Tunggakan</th>
                </tr>
              </thead>
              <tbody>
                {kas.anggota.map((a) => (
                  <tr key={a.nama} className="border-b border-tinta/15">
                    <th scope="row" className="sticky left-0 bg-latar py-2 pr-4 font-semibold">
                      {judul(a.nama)}
                    </th>
                    {idx.map((i) => (
                      <td key={i} className="px-3 py-2">
                        <span className={`mx-auto grid size-8 place-items-center rounded-lg ${a.bayar[i] ? "bg-sawah" : "bg-kertas"}`}>
                          {a.bayar[i] && (
                            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 text-kertas">
                              <path d="m3 11 5 5 9-12" fill="none" stroke="currentColor" strokeWidth="4" />
                            </svg>
                          )}
                          <span className="sr-only">{a.bayar[i] ? "Sudah bayar" : "Belum bayar"}</span>
                        </span>
                      </td>
                    ))}
                    <td className={`py-2 pl-3 text-right font-semibold whitespace-nowrap ${kurang(a) ? "" : "opacity-60"}`}>
                      {kurang(a) ? rupiah(kurang(a)) : "Lunas"}
                    </td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <th scope="row" className="sticky left-0 bg-latar py-3 pr-4">
                    Sudah bayar
                  </th>
                  {idx.map((i) => (
                    <td key={i} className="px-3 py-3 text-center whitespace-nowrap">
                      {kas.anggota.filter((a) => a.bayar[i]).length} dari {kas.anggota.length}
                    </td>
                  ))}
                  <td className="py-3 pl-3 text-right whitespace-nowrap">{rupiah(kas.anggota.reduce((s, a) => s + kurang(a), 0))}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mt-16">
        <h2 className="judul-bagian">Pengeluaran</h2>
        {kas.pengeluaran.length === 0 ? (
          <p className="mt-3">Belum ada pengeluaran.</p>
        ) : (
          <ul className="mt-5 border-t-2 border-tinta">
            {kas.pengeluaran
              .slice()
              .reverse()
              .map((p, i) => (
                <li key={i} className="flex items-baseline justify-between gap-6 border-b border-tinta/15 py-4">
                  <span>
                    <span className="block text-lg font-bold">{p.keterangan}</span>
                    <span className="text-sm">{[p.tanggal && tanggalPanjang(p.tanggal), p.kategori].filter(Boolean).join(", ")}</span>
                  </span>
                  <span className="font-display text-xl whitespace-nowrap">{rupiah(p.nominal)}</span>
                </li>
              ))}
          </ul>
        )}
      </section>
    </>
  );
}
