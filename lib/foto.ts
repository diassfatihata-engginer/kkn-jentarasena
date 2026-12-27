// Alamat foto dari Cloudinary (otomatis dikecilkan) atau dari Google Drive (lewat website ini)
export function urlFoto(foto: string, lebar: 800 | 1600 | 2600 = 800) {
  if (foto.startsWith("https://res.cloudinary.com/")) return foto.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${lebar}/`);
  return `/api/foto/${encodeURIComponent(foto)}?w=${lebar}`;
}

// Penanda pendek untuk tautan ke satu posting
export const kunciPosting = (foto: string) => foto.replace(/\.\w+$/, "").replace(/[^\w]/g, "").slice(-10);
