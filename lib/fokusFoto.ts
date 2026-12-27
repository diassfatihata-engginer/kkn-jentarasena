// Mengatur bagian foto anggota yang terlihat, supaya wajah selalu pas di tengah.
// x dan y = posisi wajah dalam persen (dari kiri, dari atas). zoom = perbesaran.
// Foto yang tidak ada di daftar memakai nilai bawaan, jadi boleh dikosongkan.
type Fokus = { x: number; y: number; zoom: number };

const bawaan: Fokus = { x: 50, y: 20, zoom: 1 };

const daftar: Record<string, Fokus> = {
  "/anggota/david.jpg": { x: 42, y: 40, zoom: 2.1 },
  "/anggota/diaz.jpg": { x: 52, y: 37, zoom: 2 },
  "/anggota/dwi.jpg": { x: 51, y: 45, zoom: 2.2 },
  "/anggota/estu.jpg": { x: 53, y: 45, zoom: 1 },
  "/anggota/faradia.jpg": { x: 46, y: 50, zoom: 2.3 },
  "/anggota/khansa.jpg": { x: 48, y: 48, zoom: 1.6 },
  "/anggota/muzakki.jpg": { x: 49, y: 47, zoom: 2 },
  "/anggota/prisa.jpg": { x: 48, y: 42, zoom: 1.8 },
  "/anggota/rahma.jpg": { x: 64, y: 33, zoom: 2.3 },
  "/anggota/ummi.jpg": { x: 66, y: 42, zoom: 2.4 },
};

export function gayaFoto(foto: string, kuat = 1) {
  const f = daftar[foto] ?? bawaan;
  return {
    objectPosition: `${f.x}% ${f.y}%`,
    transformOrigin: `${f.x}% ${f.y}%`,
    scale: String(1 + (f.zoom - 1) * kuat),
  };
}
