// Gambar guntingan kertas, meneruskan gaya logo Jentarasena.
// Warnanya mengikuti warna teks (currentColor).
export type NamaMotif = "matahari" | "sawah" | "rumah" | "gunung" | "padi" | "bintang";

const sinar = Array.from({ length: 12 }, (_, i) => i * 30);

const gambar: Record<NamaMotif, React.ReactNode> = {
  matahari: (
    <g className="putar">
      <circle cx="50" cy="50" r="46" fill="none" />
      {sinar.map((d, i) => (
        <path key={d} d={i % 2 ? "M46.5 19 49 6l5 .5-.5 12.5Z" : "M45.5 20 48 2l6.5 1-1 17Z"} transform={`rotate(${d} 50 50)`} />
      ))}
      <path
        d="M50 50c3-3 8 0 7 5-1 6-9 8-14 4-7-5-6-16 2-20 10-5 22 2 23 13 1 12-10 21-22 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </g>
  ),
  sawah: (
    <g fill="none" stroke="currentColor" strokeWidth="6.5">
      <path d="M100 78c-11 0-21 9-22 22" />
      <path d="M100 60c-21 1-39 17-40 40" />
      <path d="M100 42c-31 1-57 25-58 58" />
      <path d="M100 24c-41 2-74 33-76 76" />
      <path d="M100 6C48 9 8 48 6 100" />
    </g>
  ),
  rumah: (
    <path
      fillRule="evenodd"
      d="M33 20 78 18 95 48 88 49 89 83 14 85 13 52 6 52ZM35 29 19 51 47 50ZM24 60 24 73 36 72 36 59ZM52 85 64 84 63 59 51 60ZM71 59 72 71 82 70 81 58ZM51 41 81 40 73 26 43 27Z"
    />
  ),
  gunung: (
    <path
      fillRule="evenodd"
      d="M0 88C12 74 20 52 31 38c6-8 11-7 17 1 6 7 9 14 14 17 5-9 9-15 15-15 9 1 14 25 23 39l0 20-100 0ZM30 50c-3 5-6 11-8 17 5-4 8-3 10 1 3-5 7-5 10-1-2-7-4-13-7-17-1-2-3-2-5 0ZM60 22c0-7 6-12 12-12s12 5 12 12-5 12-12 12-12-5-12-12Z"
    />
  ),
  padi: (
    <g>
      <path d="M47 98C49 68 50 40 56 10l4 1c-5 29-7 58-8 87Z" />
      <path d="M56 22C44 22 38 14 38 4c11 1 18 7 18 18ZM60 24c12-1 18-9 18-20-11 1-18 8-18 20ZM53 42C40 42 32 34 31 22c13 1 21 8 22 20ZM57 44c13-1 21-9 22-21-13 1-21 9-22 21ZM50 63C36 63 27 54 26 41c14 1 23 9 24 22ZM54 65c14-1 23-10 24-23-14 1-23 10-24 23ZM49 84C34 84 24 75 23 61c15 1 25 10 26 23ZM53 86c15-1 25-11 26-24-15 1-25 10-26 24Z" />
    </g>
  ),
  bintang: (
    <path d="M36 8c3 20 9 27 30 31-20 4-27 11-31 32C31 50 25 43 4 40c21-4 28-11 32-32ZM76 52c2 12 6 17 19 19-13 3-17 7-20 20-2-13-6-17-18-20 12-2 16-7 19-19ZM80 8c1 8 4 11 12 12-8 2-11 5-12 13-2-8-5-11-13-13 8-1 11-4 13-12Z" />
  ),
};

export default function Motif({ nama, className = "" }: { nama: NamaMotif; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" className={className}>
      {gambar[nama]}
    </svg>
  );
}
