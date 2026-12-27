import { redirect } from "next/navigation";

// Alamat lama. Sekarang ada di /ruang.
export default function Pindah() {
  redirect("/ruang");
}
