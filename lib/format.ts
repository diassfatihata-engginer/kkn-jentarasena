// "ADIT" -> "Adit"
export const judul = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

export const hariIni = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });

const tanggal = (s: string, opsi: Intl.DateTimeFormatOptions) => {
  const d = new Date(`${s}T00:00:00+07:00`);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("id-ID", { ...opsi, timeZone: "Asia/Jakarta" });
};
export const tanggalPendek = (s: string) => tanggal(s, { day: "numeric", month: "short" });
export const tanggalPanjang = (s: string) => tanggal(s, { day: "numeric", month: "long", year: "numeric" });
export const waktu = (s: string) =>
  new Date(s).toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Jakarta" });

export const rupiah = (n: number) => (n < 0 ? "-Rp" : "Rp") + Math.abs(Math.round(n)).toLocaleString("id-ID");
export const jam = (n: number) => n.toLocaleString("id-ID", { maximumFractionDigits: 1 });
