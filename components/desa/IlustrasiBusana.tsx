// Ilustrasi sementara sampai prodi Bahasa Jawa mengunggah foto atau desain asli
export default function IlustrasiBusana({ gagrak, className = "" }: { gagrak: "Yogyakarta" | "Surakarta"; className?: string }) {
  const jogja = gagrak === "Yogyakarta";
  const id = `lurik-${gagrak}`;
  const kain = jogja ? `url(#${id})` : "#1a1a6c";
  const garis = jogja ? "#1a1a6c" : "#feeba9";
  return (
    <svg viewBox="0 0 320 460" role="img" aria-label={`Ilustrasi busana pria gagrak ${gagrak}`} className={className}>
      <defs>
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <path fill="#fcb42a" d="M0 0h14v14H0z" />
          <path fill="#1a1a6c" d="M0 0h4v14H0z" />
          <path fill="#fff5d6" d="M8 0h2v14H8z" />
        </pattern>
        <pattern id={`batik-${gagrak}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path fill="#6b3f1d" d="M0 0h24v24H0z" />
          <path fill="none" stroke="#feeba9" strokeWidth="2.5" d="M12 2 22 12 12 22 2 12Z" />
          <circle cx="12" cy="12" r="2.5" fill="#fcb42a" />
        </pattern>
      </defs>
      {/* Blangkon tampak samping: Yogyakarta memakai mondolan, Surakarta rata */}
      <g transform="translate(92 6)">
        <path fill={`url(#batik-${gagrak})`} d="M10 74C6 30 34 4 72 4s62 26 58 66c-34 16-82 18-120 4Z" />
        <path fill="#6b3f1d" d="M6 66c40 16 88 14 126-4l2 16c-40 18-90 20-130 6Z" />
        {jogja ? <circle cx="134" cy="66" r="15" fill="#6b3f1d" stroke="#feeba9" strokeWidth="2.5" /> : <path fill="#6b3f1d" d="m126 60 22-6-8 14 8 12-22-4Z" />}
      </g>
      {/* Jarik dengan wiru */}
      <path fill={`url(#batik-${gagrak})`} d="M100 292h120l10 160H90Z" />
      {[148, 160, 172].map((x) => (
        <path key={x} d={`M${x} 292l${(x - 160) / 3} 160`} stroke={jogja ? "#ffffff" : "#3d2410"} strokeWidth={jogja ? 5 : 3} />
      ))}
      {/* Atasan */}
      <path fill={kain} stroke="#1a1a6c" strokeWidth="4" strokeLinejoin="round" d="M128 104 74 124 30 262l34 14 34-86v116h124V190l34 86 34-14-44-138-54-20Z" />
      <path fill={jogja ? "#fcb42a" : "#1a1a6c"} stroke="#1a1a6c" strokeWidth="4" d="M130 92h60v22h-60Z" />
      {jogja ? (
        <path fill="none" stroke={garis} strokeWidth="4" d="M160 114c26 24 30 40 30 58v134" />
      ) : (
        <>
          <path fill="none" stroke={garis} strokeWidth="3" d="M160 114c34 18 40 50 32 82-4 20-18 60-22 110" />
          {[140, 166, 192, 218].map((y, i) => (
            <circle key={y} cx={[184, 194, 193, 187][i]} cy={y} r="5" fill="#fcb42a" />
          ))}
        </>
      )}
      <path fill="#f78b9e" d="M98 284h124v22H98Z" />
    </svg>
  );
}
