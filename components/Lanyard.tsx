"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Anggota } from "@/data/anggota";
import tali from "@/components/aset/tali.png";
import { KartuBelakang, KartuDepan } from "@/components/KartuAnggota";

const JANGKAR = -40; // titik gantung di atas panel (px)

// Kartu yang tergantung di tali. Seret lalu lepas untuk mengayun, klik untuk membalik.
function Gantungan({ a, ke }: { a: Anggota; ke: number }) {
  const panel = useRef<HTMLDivElement>(null);
  const ayun = useRef<HTMLDivElement>(null);
  const gerak = useRef({ sudut: 0, laju: 0, tarik: 0, seret: false, geser: 0, x: 0, y: 0, frame: 0 });
  const [balik, setBalik] = useState(false);

  const jalan = useCallback(() => {
    const g = gerak.current;
    if (g.frame) return;
    let lalu = performance.now();
    const langkah = (kini: number) => {
      const dt = Math.min(0.032, (kini - lalu) / 1000);
      lalu = kini;
      if (!g.seret) {
        g.laju += (-38 * g.sudut - 1.7 * g.laju) * dt;
        g.sudut += g.laju * dt;
        g.tarik += -g.tarik * Math.min(1, 12 * dt);
      }
      if (ayun.current) ayun.current.style.transform = `translateY(${g.tarik}px) rotate(${g.sudut}rad)`;
      const diam = !g.seret && Math.abs(g.sudut) < 0.002 && Math.abs(g.laju) < 0.01 && Math.abs(g.tarik) < 0.3;
      g.frame = diam ? 0 : requestAnimationFrame(langkah);
    };
    g.frame = requestAnimationFrame(langkah);
  }, []);

  // Kartu baru masuk sambil berayun
  useEffect(() => {
    const g = gerak.current;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      g.sudut = 0.34;
      g.tarik = -60;
      jalan();
    }
    return () => {
      cancelAnimationFrame(g.frame);
      g.frame = 0;
    };
  }, [jalan]);

  function pindah(e: React.PointerEvent) {
    const g = gerak.current;
    if (!g.seret || !panel.current) return;
    const k = panel.current.getBoundingClientRect();
    const dx = e.clientX - (k.left + k.width / 2);
    const dy = Math.max(80, e.clientY - (k.top + JANGKAR));
    const baru = Math.max(-1, Math.min(1, -Math.atan2(dx - g.x, dy)));
    g.geser += Math.abs(e.movementX) + Math.abs(e.movementY);
    g.laju = (baru - g.sudut) * 18;
    g.sudut = baru;
    g.tarik = Math.max(-20, Math.min(50, (e.clientY - g.y) * 0.35));
  }
  const lepas = () => (gerak.current.seret = false);

  return (
    <div ref={panel} className="relative h-[36rem] overflow-hidden rounded-3xl bg-mentega select-none">
      <div ref={ayun} className="absolute inset-x-0 mx-auto w-60" style={{ top: JANGKAR, transformOrigin: "50% 0" }}>
        {/* Dua sisi tali lanyard navy yang bertemu di pengait */}
        <div className="relative mx-auto h-40 w-8" aria-hidden="true">
          {[13, -13].map((s) => (
            <div key={s} className="absolute bottom-0 left-0 h-72 w-8 origin-bottom" style={{ rotate: `${s}deg`, backgroundImage: `url(${tali.src})`, backgroundSize: "32px auto", backgroundPosition: "bottom" }} />
          ))}
        </div>
        <div className="relative z-10 mx-auto -mt-1 h-6 w-10 rounded-md bg-tinta" />
        <button
          type="button"
          aria-label={`Kartu ${a.nama}. ${a.jabatan}, ${a.prodi}. Klik untuk membalik.`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const g = gerak.current;
            const k = panel.current!.getBoundingClientRect();
            // jarak pegangan dari garis tali, supaya kartu tidak melompat saat dipegang
            g.x = e.clientX - (k.left + k.width / 2) + Math.tan(g.sudut) * (e.clientY - k.top - JANGKAR);
            g.y = e.clientY;
            g.seret = true;
            g.geser = 0;
            jalan();
          }}
          onPointerMove={pindah}
          onPointerUp={lepas}
          onPointerCancel={lepas}
          onClick={() => gerak.current.geser < 8 && setBalik(!balik)}
          className="-mt-1 block w-full cursor-grab touch-pan-y [perspective:1000px] active:cursor-grabbing"
        >
          <span className="relative block transition-transform duration-500 [transform-style:preserve-3d]" style={{ transform: balik ? "rotateY(180deg)" : undefined }}>
            <span className="block [backface-visibility:hidden]">
              <KartuDepan a={a} ke={ke} />
            </span>
            <span className="absolute inset-0 block [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <KartuBelakang a={a} ke={ke} />
            </span>
          </span>
        </button>
      </div>
      <p className="absolute inset-x-0 bottom-3 text-center text-sm">Seret untuk mengayun, klik untuk membalik</p>
    </div>
  );
}

export default function Lanyard({ anggota }: { anggota: Anggota[] }) {
  const [ke, setKe] = useState(0);
  const atas = useRef<HTMLDivElement>(null);

  return (
    <div className="grid gap-8 lg:grid-cols-[24rem_1fr] lg:gap-14">
      <div ref={atas} className="scroll-mt-24 self-start lg:sticky lg:top-24">
        <Gantungan key={ke} a={anggota[ke]} ke={ke} />
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
        {anggota.map((a, i) => (
          <li key={a.nama}>
            <button
              type="button"
              aria-pressed={ke === i}
              aria-label={`Lihat kartu ${a.nama}`}
              onClick={() => {
                setKe(i);
                if (innerWidth < 1024) atas.current?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`block w-full cursor-pointer rounded-[5%/3.2%] transition-transform duration-300 hover:-translate-y-2 hover:rotate-1 ${ke === i ? "outline-4 outline-offset-4 outline-kunyit" : ""}`}
            >
              <KartuDepan a={a} ke={i} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
