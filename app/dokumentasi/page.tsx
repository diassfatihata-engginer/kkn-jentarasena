export default function DokumentasiPage() {
  const rencana = ["Foto kegiatan", "Video kegiatan", "Rapat dan survei", "Pelaksanaan proker", "Sebelum dan sesudah"];
  return (
    <main className="mx-auto max-w-4xl px-5 py-14">
      <p className="inline-block rounded-full bg-orange px-4 py-1 text-sm font-semibold">Dokumentasi</p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">Jurnal Perjalanan</h1>
      <p className="mt-4 text-lg">
        Galeri kegiatan akan diisi setelah pengabdian dimulai. Setiap foto akan dihubungkan dengan program
        kerjanya.
      </p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {rencana.map((r) => (
          <li key={r} className="rounded-full bg-sky px-4 py-2 text-sm font-medium">
            {r}
          </li>
        ))}
      </ul>
    </main>
  );
}
