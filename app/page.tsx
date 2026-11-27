import Link from "next/link";

const statistik = [
  ["12", "Anggota"],
  ["8", "Program Kerja"],
  ["45", "Hari"],
  ["1", "Desa"],
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="inline-block rounded-full bg-orange px-4 py-1 text-sm font-semibold">
          KKN 2026 · Yogyakarta
        </p>
        <h1 className="font-display mt-5 text-5xl font-extrabold leading-tight md:text-7xl">
          Mengabdi dengan <span className="text-blush">hati</span>,
          <br />
          berkarya dengan <span className="text-pistachio">ide</span>.
        </h1>
        <p className="mt-5 max-w-xl text-lg">
          Kami kelompok KKN lintas bidang Teknik, FISIP, dan Seni Budaya yang belajar
          dan bergerak bersama masyarakat.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/proker" className="rounded-full bg-ocean px-6 py-3 font-semibold text-butter">
            Lihat Proker
          </Link>
          <Link href="/tentang" className="rounded-full border-2 border-ocean px-6 py-3 font-semibold">
            Tentang Kami
          </Link>
        </div>
      </section>

      <section className="bg-sky py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
          {statistik.map(([angka, label]) => (
            <div key={label} className="rounded-3xl bg-butter p-6 text-center">
              <p className="font-display text-4xl font-extrabold">{angka}</p>
              <p className="text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}