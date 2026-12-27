import { tanggalPendek } from "@/lib/format";

// Grafik garis satu ukuran dari waktu ke waktu
export default function Grafik({ judul, satuan, data, warna }: { judul: string; satuan: string; data: { tanggal: string; nilai: number }[]; warna: string }) {
  const d = data.filter((x) => x.nilai > 0).slice(-12);
  const L = 420;
  const T = 170;
  const min = Math.min(...d.map((x) => x.nilai));
  const maks = Math.max(...d.map((x) => x.nilai));
  const jarak = Math.max(1, maks - min);
  const x = (i: number) => (d.length === 1 ? L / 2 : 28 + (i * (L - 56)) / (d.length - 1));
  const y = (n: number) => T - 34 - ((n - min) / jarak) * (T - 82);
  const angka = (n: number) => n.toLocaleString("id-ID", { maximumFractionDigits: 2 });

  return (
    <figure>
      <figcaption className="font-bold">
        {judul} ({satuan})
      </figcaption>
      {d.length === 0 ? (
        <p className="mt-2">Belum ada data.</p>
      ) : (
        <svg viewBox={`0 0 ${L} ${T}`} role="img" aria-label={`${judul}: ${d.map((p) => `${tanggalPendek(p.tanggal)} ${angka(p.nilai)}`).join(", ")}`} className="mt-1 w-full">
          <path d={`M0 ${T - 24}H${L}`} stroke="#1a1a6c" strokeOpacity="0.2" />
          <path d={d.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.nilai)}`).join("")} fill="none" stroke={warna} strokeWidth="3" />
          {d.map((p, i) => (
            <g key={i} textAnchor="middle" fill="#1a1a6c">
              <circle cx={x(i)} cy={y(p.nilai)} r="5" fill={warna} />
              {(d.length <= 6 || i === 0 || i === d.length - 1) && (
                <>
                  <text x={x(i)} y={y(p.nilai) - 12} fontSize="13" fontWeight="700">
                    {angka(p.nilai)}
                  </text>
                  <text x={x(i)} y={T - 7} fontSize="12">
                    {tanggalPendek(p.tanggal)}
                  </text>
                </>
              )}
            </g>
          ))}
        </svg>
      )}
    </figure>
  );
}
