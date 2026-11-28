import type { Status } from "@/data/proker";

const warna: Record<Status, string> = {
  Perencanaan: "bg-orange",
  Berjalan: "bg-sky",
  Selesai: "bg-pistachio text-white",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${warna[status]}`}>{status}</span>
  );
}
