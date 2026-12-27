"use client";

import { useEffect, useRef, useState } from "react";
import type { Karya } from "@/lib/karya";

type Bagian = { judul: string; isi: string; arti: string };

// Contoh teks. Diganti otomatis begitu prodi Bahasa Jawa mengisi teks pranatacara.
const contoh: Bagian[] = [
  {
    judul: "Salam pambuka",
    isi: "Assalamu'alaikum warahmatullahi wabarakatuh.\nPara rawuh ingkang dhahat kinurmatan, para pinisepuh ingkang satuhu kinabekten, sarta para kadang mudha ingkang kula tresnani.",
    arti: "Para hadirin yang sangat kami hormati, para sesepuh yang sungguh kami muliakan, serta para pemuda yang saya cintai.",
  },
  {
    judul: "Puji syukur",
    isi: "Mangga kula dherekaken muji syukur wonten ngarsanipun Gusti ingkang Maha Kuwaos, awit saking rahmatipun kita saged makempal ing papan punika kanthi wilujeng.",
    arti: "Mari kita panjatkan puji syukur kepada Tuhan Yang Maha Kuasa, karena rahmat-Nya kita dapat berkumpul di tempat ini dengan selamat.",
  },
  {
    judul: "Reroncening adicara",
    isi: "Keparenga kula ngaturaken reroncening adicara.\nIngkang sepisan, pambuka.\nKaping kalih, atur pambagyaharja.\nKaping tiga, wosing adicara.\nWondene ingkang pungkasan, panutup.",
    arti: "Perkenankan saya menyampaikan susunan acara. Pertama pembukaan, kedua sambutan selamat datang, ketiga acara inti, dan terakhir penutup.",
  },
  {
    judul: "Panutup",
    isi: "Paripurna sampun reroncening adicara. Minangka pranatacara, menawi wonten kithaling atur saha solah bawa ingkang kirang mranani penggalih, kula nyuwun agunging pangapunten. Nuwun.",
    arti: "Selesailah seluruh rangkaian acara. Sebagai pembawa acara, bila ada tutur kata dan sikap yang kurang berkenan di hati, saya mohon maaf sebesar-besarnya. Terima kasih.",
  },
];

// Teks pranatacara: huruf bisa dibesarkan, arti bisa ditampilkan, dan ada mode latihan satu layar penuh
export default function Pranatacara({ karya }: { karya: Karya[] }) {
  const bagian: Bagian[] = karya.length ? karya.map((k) => ({ judul: k.judul, isi: k.isi, arti: k.tambahan })) : contoh;
  const [ukuran, setUkuran] = useState(22);
  const [arti, setArti] = useState(true);
  const [latih, setLatih] = useState<number | null>(null);
  const jendela = useRef<HTMLDialogElement>(null);

  const buka = latih !== null;
  useEffect(() => {
    if (buka) jendela.current?.showModal();
    else jendela.current?.close();
  }, [buka]);

  useEffect(() => {
    if (!buka) return;
    const tombol = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setLatih((n) => Math.min(bagian.length - 1, (n ?? 0) + 1));
      if (e.key === "ArrowLeft") setLatih((n) => Math.max(0, (n ?? 0) - 1));
    };
    addEventListener("keydown", tombol);
    return () => removeEventListener("keydown", tombol);
  }, [buka, bagian.length]);

  return (
    <section id="pranatacara" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="judul-bagian">Teks pranatacara</h2>
          <p className="mt-3 max-w-xl text-lg leading-relaxed">Untuk pemuda yang ingin belajar membawakan acara dalam bahasa Jawa krama.</p>
        </div>
        <button type="button" onClick={() => setLatih(0)} className="tombol bg-biru text-white">
          Mulai latihan
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-y-2 border-tinta py-3">
        <span className="font-bold">Ukuran huruf</span>
        <button type="button" aria-label="Kecilkan huruf" onClick={() => setUkuran((n) => Math.max(16, n - 3))} className="tombol size-11 min-h-11 bg-kertas p-0 text-base">
          A
        </button>
        <button type="button" aria-label="Besarkan huruf" onClick={() => setUkuran((n) => Math.min(40, n + 3))} className="tombol size-11 min-h-11 bg-kertas p-0 text-2xl">
          A
        </button>
        <label className="ml-auto flex min-h-11 cursor-pointer items-center gap-2 font-bold">
          <input type="checkbox" checked={arti} onChange={(e) => setArti(e.target.checked)} className="size-5 accent-biru" />
          Tampilkan arti
        </label>
      </div>

      <ol>
        {bagian.map((b, i) => (
          <li key={i} className="grid gap-4 border-b border-tinta/20 py-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
            <h3 className="font-display text-2xl leading-tight">{b.judul}</h3>
            <div>
              <p lang="jv" className="max-w-3xl leading-relaxed font-medium whitespace-pre-line" style={{ fontSize: ukuran }}>
                {b.isi}
              </p>
              {arti && b.arti && <p className="mt-4 max-w-3xl border-l-4 border-kunyit pl-4 leading-relaxed whitespace-pre-line">{b.arti}</p>}
            </div>
          </li>
        ))}
      </ol>
      {!karya.length && <p className="mt-4 text-sm">Teks contoh, menunggu pemeriksaan dan materi dari prodi Bahasa Jawa.</p>}

      <dialog ref={jendela} onClose={() => setLatih(null)} aria-label="Mode latihan" className="aura m-0 h-dvh max-h-none w-screen max-w-none text-white">
        {buka && (
          <div className="flex h-full flex-col p-6 md:p-12">
            <div className="flex items-center justify-between gap-4">
              <p className="font-display text-2xl text-mentega md:text-3xl">{bagian[latih].judul}</p>
              <button type="button" onClick={() => setLatih(null)} className="tombol bg-mentega text-tinta">
                Selesai
              </button>
            </div>
            <div className="flex flex-1 overflow-y-auto py-8">
              <p lang="jv" className="m-auto max-w-5xl text-[clamp(1.6rem,4.4vw,3.6rem)] leading-snug font-medium whitespace-pre-line">
                {bagian[latih].isi}
              </p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" disabled={latih === 0} onClick={() => setLatih(latih - 1)} className="tombol bg-white text-tinta">
                Sebelumnya
              </button>
              <span className="tabular-nums">
                {latih + 1} dari {bagian.length}
              </span>
              <button type="button" disabled={latih === bagian.length - 1} onClick={() => setLatih(latih + 1)} className="tombol bg-kunyit text-tinta">
                Berikutnya
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
