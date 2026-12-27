"use client";

import { useEffect, useRef } from "react";

// Kalimat yang kata-katanya menyala satu per satu mengikuti guliran halaman
export default function TeksMenyala({ children }: { children: string }) {
  const wadah = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const p = wadah.current;
    if (!p || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kata = Array.from(p.children) as HTMLElement[];
    let antre = 0;
    const hitung = () => {
      antre = 0;
      const k = p.getBoundingClientRect();
      const maju = (innerHeight * 0.85 - k.top) / (k.height + innerHeight * 0.35);
      kata.forEach((s, i) => {
        s.style.opacity = String(Math.min(1, Math.max(0.16, (maju * kata.length - i) / 4)));
      });
    };
    const gulir = () => (antre ||= requestAnimationFrame(hitung));
    hitung();
    addEventListener("scroll", gulir, { passive: true });
    addEventListener("resize", gulir);
    return () => {
      removeEventListener("scroll", gulir);
      removeEventListener("resize", gulir);
      cancelAnimationFrame(antre);
    };
  }, []);

  return (
    <p ref={wadah} className="font-display max-w-5xl text-[clamp(1.7rem,3.9vw,3.4rem)] leading-[1.18]">
      {children.split(" ").map((k, i) => (
        <span key={i}>{k} </span>
      ))}
    </p>
  );
}
