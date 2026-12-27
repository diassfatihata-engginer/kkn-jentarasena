import type { Metadata } from "next";
import KepalaHalaman from "@/components/KepalaHalaman";
import EmpatRuang from "@/components/desa/EmpatRuang";

export const metadata: Metadata = { title: "Ruang desa" };

export default function DesaPage() {
  return (
    <main>
      <KepalaHalaman judul="Ruang untuk warga" motif="semanggi" warnaMotif="text-langit">
        Empat ruang yang kami siapkan bersama warga. Isinya terus bertambah selama pengabdian.
      </KepalaHalaman>
      <div className="wadah pt-16">
        <EmpatRuang />
      </div>
    </main>
  );
}
