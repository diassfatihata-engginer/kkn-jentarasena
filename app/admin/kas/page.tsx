import { Suspense } from "react";
import Link from "next/link";
import { ambilData } from "@/lib/sheet";
import AdminKas from "@/components/AdminKas";

async function Isi() {
  const hasil = await ambilData();
  if (!hasil.ok) {
    return <p className="mt-8 rounded-3xl bg-blush p-6 font-semibold">{hasil.pesan}</p>;
  }
  const hariIni = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
  return <AdminKas kas={hasil.data.kas} hariIni={hariIni} />;
}

export default function AdminKasPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <p className="inline-block rounded-full bg-blush px-4 py-1 text-sm font-semibold">Khusus bendahara</p>
      <h1 className="font-display mt-4 text-4xl font-extrabold md:text-5xl">Kelola Kas</h1>
      <p className="mt-3 max-w-2xl text-lg">
        Centang iuran dan catat pengeluaran langsung dari sini. Perubahan tersimpan ke Google Spreadsheet dan
        langsung tampil di halaman{" "}
        <Link href="/keuangan" className="font-semibold underline">
          Keuangan
        </Link>
        .
      </p>
      <Suspense fallback={<p className="mt-8">Memuat data kas...</p>}>
        <Isi />
      </Suspense>
    </main>
  );
}
