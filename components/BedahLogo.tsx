"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { maknaLogo } from "@/lib/maknaLogo";

// Makna logo: bagian yang sedang dibaca menyala di logo
export default function BedahLogo() {
  const [ke, setKe] = useState(0);
  const daftar = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let antre = 0;
    const hitung = () => {
      antre = 0;
      const jarak = Array.from(daftar.current?.children ?? []).map((l) => {
        const k = l.getBoundingClientRect();
        return Math.abs(k.top + k.height / 2 - innerHeight / 2);
      });
      setKe(jarak.indexOf(Math.min(...jarak)));
    };
    const gulir = () => (antre ||= requestAnimationFrame(hitung));
    gulir();
    addEventListener("scroll", gulir, { passive: true });
    return () => {
      removeEventListener("scroll", gulir);
      cancelAnimationFrame(antre);
    };
  }, []);

  function lompatKe(e: React.MouseEvent) {
    const nama = (e.target as Element).closest("[data-bagian]")?.getAttribute("data-bagian");
    const i = maknaLogo.findIndex((m) => m.bagian === nama);
    if (i >= 0) daftar.current?.children[i].scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className="grid lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-24">
      <div className="sticky top-[4.25rem] z-10 self-start bg-latar py-4 lg:top-[calc(50vh-13rem)] lg:py-0">
        <div onClick={lompatKe} className="mx-auto w-40 cursor-pointer sm:w-52 lg:w-full">
          <Logo sorot={maknaLogo[ke].bagian} className="w-full" />
        </div>
      </div>
      <ol ref={daftar} className="lg:py-[12vh]">
        {maknaLogo.map((m, i) => (
          <li key={m.bagian} className={`flex min-h-[34vh] flex-col justify-center transition-opacity duration-500 ${ke === i ? "" : "opacity-25"}`}>
            <h3 className="judul-bagian">{m.judul}</h3>
            <p className="mt-3 max-w-md text-xl leading-relaxed">{m.isi}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
