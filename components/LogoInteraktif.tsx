"use client";

import { useRef, useState } from "react";
import Logo from "@/components/Logo";

// Logo besar di beranda: miring mengikuti kursor, dan sosoknya melompat saat disentuh
export default function LogoInteraktif() {
  const papan = useRef<HTMLButtonElement>(null);
  const [lompat, setLompat] = useState(false);

  function miring(e: React.PointerEvent) {
    const p = papan.current;
    if (!p || e.pointerType === "touch") return;
    const k = p.getBoundingClientRect();
    const x = (e.clientX - k.left) / k.width - 0.5;
    const y = (e.clientY - k.top) / k.height - 0.5;
    p.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
  }

  return (
    <div className="[perspective:900px]">
      <button
        ref={papan}
        type="button"
        aria-label="Buat sosok di logo melompat"
        onPointerMove={miring}
        onPointerLeave={() => papan.current && (papan.current.style.transform = "")}
        onClick={() => {
          setLompat(false);
          requestAnimationFrame(() => setLompat(true));
        }}
        onAnimationEnd={(e) => e.animationName === "lompat" && (e.target as Element).classList.contains("penari-1") && setLompat(false)}
        className={`block w-full cursor-pointer rounded-[30%] transition-transform duration-300 ease-out ${lompat ? "lompat" : ""}`}
      >
        <Logo hidup className="w-full" />
      </button>
    </div>
  );
}
