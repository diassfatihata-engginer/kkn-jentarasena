import { useId } from "react";
import { bentuk as b } from "@/components/bentukLogo";

export type Bagian = "orang" | "matahari" | "gunung" | "rumah" | "sawah" | "padi" | "bintang";

// Logo Jentarasena.
// hidup = matahari berputar, burung melayang, dan orang menari.
// sorot = hanya satu bagian yang menyala, dipakai saat menjelaskan makna logo.
export default function Logo({
  hidup = false,
  sorot = null,
  className = "",
}: {
  hidup?: boolean;
  sorot?: Bagian | null;
  className?: string;
}) {
  const id = useId();
  const [cx, cy] = b.matahari.pusat;
  const g = (n: Bagian) => ({
    "data-bagian": n,
    className: "transition-[opacity,fill,stroke] duration-500",
    opacity: sorot && sorot !== n ? 0.28 : 1,
    fill: sorot === n ? "#1b2559" : "#fff7dd",
    stroke: "none",
  });
  const warna = (n: Bagian) => (sorot === n ? "#1b2559" : "#fff7dd");

  return (
    <svg viewBox="36 40 440 438" role="img" aria-label="Logo Jentarasena" className={`${hidup ? "logo-hidup" : ""} ${className}`}>
      <defs>
        <clipPath id={`${id}b`}>
          <path d={b.bingkai} />
        </clipPath>
        <mask id={`${id}c`} maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">
          <rect width="512" height="512" fill="#fff" />
          <g stroke="#000" strokeWidth="13" strokeLinejoin="round">
            <path d={b.dewasa} />
            <path d={b.anak} />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${id}b)`}>
        <path fill="#f88b9e" d="M0 0H242L237 250 0 256Z" />
        <path fill="#3d56b8" d="M237 0H512V270L280 280 229 236 233 172Z" />
        <path fill="#fcb42a" d="M0 240 229 230 308 219 291 278 300 512H0Z" />
        <path fill="#749e0a" d="M512 256 290 270 264 350 240 430 232 512H512Z" />
        <g {...g("gunung")}>
          <g mask={`url(#${id}c)`}>
            {b.gunung.map((d) => (
              <path key={d} d={d} />
            ))}
            <g fill="none" strokeWidth="5.5" strokeLinecap="round">
              <path stroke="#fcb42a" d={b.salju[0]} />
              <path stroke="#f88b9e" d={b.salju[1]} />
            </g>
          </g>
        </g>
        <g {...g("bintang")}>
          {b.bintang.map((d, i) => (
            <path key={d} d={d} className={`kerlip kerlip-${i}`} />
          ))}
        </g>
        <g {...g("matahari")}>
          <g mask={`url(#${id}c)`} fill="none" stroke={warna("matahari")} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
            {b.burung.map((d, i) => (
              <path key={d} d={d} className={`burung burung-${i}`} />
            ))}
          </g>
          <g className="surya">
            <circle cx={cx} cy={cy} r="58" fill="none" />
            <path fill="none" stroke={warna("matahari")} strokeWidth="8.5" strokeLinecap="round" d={b.matahari.spiral} />
            {b.matahari.sinar.map((r) => (
              <ellipse key={r} cx={cx + 47} cy={cy} rx="9.5" ry="6.5" transform={`rotate(${r} ${cx} ${cy})`} />
            ))}
          </g>
        </g>
        <g {...g("rumah")}>
          <path fillRule="evenodd" d={b.rumah.join("")} />
        </g>
        <g {...g("sawah")}>
          <g fill="none" stroke={warna("sawah")} strokeWidth="16">
            {b.sawah.map((r) => (
              <circle key={r} cx="452" cy="486" r={r} />
            ))}
          </g>
          <path d={b.tunas.join("")} />
        </g>
        <g {...g("padi")}>
          <g className="rumpun">
            {b.padi.map((r) => (
              <path key={r} d="M112 500C90 452 93 392 112 352 131 392 134 452 112 500Z" transform={`rotate(${r} 112 520)`} />
            ))}
          </g>
        </g>
        <g {...g("orang")}>
          <path d={b.dewasa} className="penari penari-0" />
          <path d={b.anak} className="penari penari-1" />
        </g>
      </g>
    </svg>
  );
}
