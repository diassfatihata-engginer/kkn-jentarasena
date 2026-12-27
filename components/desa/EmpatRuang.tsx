import Link from "next/link";
import Logo from "@/components/Logo";
import { ruangDesa } from "@/lib/karya";

// Logo kelompok sebagai pintu: tiap keping membuka satu ruang desa
export default function EmpatRuang() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {ruangDesa.map((r) => (
        <li key={r.href}>
          <Link href={r.href} className={`group grid h-full grid-cols-[6.5rem_1fr] items-center gap-6 rounded-3xl p-7 sm:grid-cols-[10rem_1fr] md:p-9 ${r.kelas}`}>
            <Logo hanya={r.keping} className="w-full transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-3" />
            <span>
              <span className="font-display block text-3xl leading-tight md:text-4xl">{r.judul}</span>
              <span className="mt-3 block leading-relaxed">{r.isi}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
