import Motif, { type NamaMotif } from "@/components/Motif";
import Logo, { type Bagian } from "@/components/Logo";
import Hiasan from "@/components/Hiasan";

// Kepala setiap halaman: latar navy, judul berhuruf awal tulisan tangan, dan satu keping logo atau motif
export default function KepalaHalaman({
  judul,
  motif,
  keping,
  warnaMotif = "text-jambon",
  children,
}: {
  judul: string;
  motif?: NamaMotif;
  keping?: Bagian;
  warnaMotif?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="aura overflow-hidden text-white">
      <Hiasan />
      <div className="wadah grid items-center gap-10 py-16 sm:grid-cols-[1fr_auto] md:py-24">
        <div>
          <h1 className="judul-besar aksara pt-6 text-mentega">{judul}</h1>
          {children && <div className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">{children}</div>}
        </div>
        {keping && <Logo hanya={keping} className="hidden size-44 sm:block lg:mr-16 lg:size-64" />}
        {motif && <Motif nama={motif} className={`hidden size-44 sm:block lg:mr-16 lg:size-64 ${warnaMotif}`} />}
      </div>
    </header>
  );
}
