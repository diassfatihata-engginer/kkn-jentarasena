// Gambar alat: papan timbangan, tiang, dan sensor tinggi di atas. Anak tampil saat menimbang.
export default function AlatTimbang({ anak, angka, className = "" }: { anak: boolean; angka: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 400" role="img" aria-label="Alat timbangan dan pengukur tinggi" className={className}>
      <path fill="#0d1a85" d="M214 40h22v308h-22zM96 40h140v20H96z" />
      <path fill="#fcb42a" d="M112 60h46v18h-46z" />
      {anak && <path className="animate-pulse" stroke="#f78b9e" strokeWidth="4" strokeDasharray="8 8" d="M135 82v66" />}
      <g className={`transition-all duration-700 ${anak ? "" : "-translate-x-24 opacity-0"}`}>
        <circle cx="135" cy="186" r="34" fill="#93c471" />
        <path fill="#729c0d" d="M92 332v-52c0-34 16-52 43-52s43 18 43 52v52h-30v-40h-26v40Z" />
        <circle cx="123" cy="184" r="4" fill="#1a1a6c" />
        <circle cx="147" cy="184" r="4" fill="#1a1a6c" />
        <path d="M124 198c6 7 16 7 22 0" fill="none" stroke="#1a1a6c" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path fill="#fb8b9e" d="M40 334h210c8 0 14 6 14 14v16H26v-16c0-8 6-14 14-14Z" />
      <path fill="#0d1a85" d="M50 364h24v14H50zM216 364h24v14h-24z" />
      <path fill="#1a1a6c" d="M196 150h92c6 0 10 4 10 10v54c0 6-4 10-10 10h-92c-6 0-10-4-10-10v-54c0-6 4-10 10-10Z" />
      <text x="242" y="195" textAnchor="middle" fill="#feeba9" fontSize="25" fontWeight="700">
        {angka}
      </text>
    </svg>
  );
}
