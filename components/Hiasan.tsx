import Motif from "@/components/Motif";

// Bintang dan bunga berpendar di sudut latar navy, seperti di kartu anggota
export default function Hiasan() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Motif nama="bintang" className="melayang absolute -top-10 -left-14 size-32 rotate-12 text-[#a3d34a] blur-[3px] md:size-56" />
      <Motif nama="bunga" className="melayang absolute -right-14 -bottom-16 size-36 text-[#b7d95e] blur-[3px] [animation-delay:-3s] md:size-72" />
    </div>
  );
}
