import { bentuk } from "@/components/bentukLogo";

export type Bagian = keyof typeof bentuk;

// Logo Jentarasena: pohon, buku, bata, dan matahari.
// hidup = keping-kepingnya tersusun saat halaman dibuka dan terangkat saat disentuh.
// sorot = hanya satu keping yang menyala. polos = satu warna saja (mengikuti warna teks).
export default function Logo({
  hidup = false,
  sorot = null,
  hanya = null,
  className = "",
}: {
  hidup?: boolean;
  sorot?: Bagian | null;
  hanya?: Bagian | null;
  className?: string;
}) {
  const kotak = { pohon: "22 6 372 372", buku: "424 6 372 372", bata: "0 398 408 398", matahari: "424 402 392 392" };
  return (
    <svg viewBox={hanya ? kotak[hanya] : "0 4 797 792"} role="img" aria-label={hanya ? "" : "Logo Jentarasena"} aria-hidden={hanya ? true : undefined} className={`overflow-visible ${hidup ? "logo-hidup" : ""} ${className}`}>
      {(Object.keys(bentuk) as Bagian[])
        .filter((b) => !hanya || b === hanya)
        .map((b) => (
          <g key={b} data-bagian={b} className={`keping keping-${b}`} opacity={sorot && sorot !== b ? 0.16 : 1}>
            {bentuk[b].map(([warna, d], i) => (
              <path key={i} fill={warna} fillRule="evenodd" d={d} />
            ))}
          </g>
        ))}
    </svg>
  );
}
