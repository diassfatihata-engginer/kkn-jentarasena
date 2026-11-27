export default function TentangPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-14">
      <p className="inline-block rounded-full bg-orange px-4 py-1 text-sm font-semibold">
        Tentang Kami
      </p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-6xl">
        Jentarasena<span className="text-blush">.Mengabdi</span>
      </h1>
      <p className="mt-5 text-lg">
        Isi dengan cerita singkat kelompokmu: siapa kalian, dari bidang apa saja, dan
        mengapa memilih mengabdi di desa ini.
      </p>

      <section className="mt-10 rounded-3xl bg-sky p-7">
        <h2 className="font-display text-2xl font-bold">Makna Nama</h2>
        <p className="mt-2">
          Tulis arti nama Jentarasena dan filosofi di baliknya di sini.
        </p>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border-2 border-ocean bg-white p-7">
          <h2 className="font-display text-2xl font-bold">Visi</h2>
          <p className="mt-2">Tulis visi kelompok di sini.</p>
        </section>
        <section className="rounded-3xl border-2 border-ocean bg-white p-7">
          <h2 className="font-display text-2xl font-bold">Misi</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Misi pertama</li>
            <li>Misi kedua</li>
            <li>Misi ketiga</li>
          </ul>
        </section>
      </div>

      <section className="mt-6 rounded-3xl bg-pistachio p-7 text-white">
        <h2 className="font-display text-2xl font-bold">Tema Pengabdian</h2>
        <p className="mt-2">
          Contoh: Yogyakarta, pengabdian, inovasi berkelanjutan, teknologi, dan budaya.
        </p>
      </section>
    </main>
  );
}