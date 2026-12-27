// Bentuk-bentuk dari tali lanyard Jentarasena. Warnanya mengikuti warna teks (currentColor).
export type NamaMotif = "bunga" | "semanggi" | "bintang" | "percik" | "kompas" | "tangga" | "puzzle" | "panah";

const putar = (n: number) => Array.from({ length: n }, (_, i) => (360 / n) * i);
const runcing = (n: number, luar: number, dalam: number) =>
  "M" +
  Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? dalam : luar;
    const s = (Math.PI * i) / n - Math.PI / 2;
    return `${(50 + r * Math.cos(s)).toFixed(1)} ${(50 + r * Math.sin(s)).toFixed(1)}`;
  }).join("L") +
  "Z";

const gambar: Record<NamaMotif, React.ReactNode> = {
  bunga: putar(5).map((d) => <path key={d} d="M50 52C40 38 32 24 38 12c5-10 19-10 24 0 6 12-2 26-12 40Z" transform={`rotate(${d} 50 52)`} />),
  semanggi: (
    <>
      {[28, 72].flatMap((x) => [28, 72].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="24" />))}
      <path d="M28 28h44v44H28Z" />
    </>
  ),
  bintang: <path d={runcing(5, 48, 24)} strokeWidth="7" stroke="currentColor" strokeLinejoin="round" />,
  percik: <path d={runcing(12, 48, 25)} />,
  kompas: <path fillRule="evenodd" d="M2 2h96v96H2ZM50 8C47 34 34 47 8 50c26 3 39 16 42 42 3-26 16-39 42-42C66 47 53 34 50 8Z" />,
  tangga: <path d="M0 100V4h22v20h22v20h22v20h22v20h12v16Z" />,
  puzzle: <path d="M4 26h28c-7-12 0-24 12-24s19 12 12 24h28v28c12-7 14 0 14 10s-4 17-14 10v24H4Z" />,
  panah: (
    <g fill="none" stroke="currentColor" strokeWidth="10">
      <path d="M8 40 50 8l42 32M8 66l42-32 42 32M8 92l42-32 42 32" />
    </g>
  ),
};

export default function Motif({ nama, className = "" }: { nama: NamaMotif; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" className={className}>
      {gambar[nama]}
    </svg>
  );
}
