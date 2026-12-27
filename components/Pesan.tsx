// Kotak pemberitahuan saat data kosong atau gagal dimuat
export default function Pesan({ judul, children }: { judul: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-kertas p-6 md:p-8">
      <p className="font-display text-2xl">{judul}</p>
      {children && <div className="mt-2 max-w-2xl leading-relaxed">{children}</div>}
    </div>
  );
}

export function Memuat({ apa }: { apa: string }) {
  return (
    <p role="status" className="py-10 font-semibold">
      Mengambil {apa}...
    </p>
  );
}
