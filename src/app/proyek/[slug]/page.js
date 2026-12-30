import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabase";

async function ambilProyek(slug) {
  // 1. Cari slug yang persis sama
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (data) return data;

  // 2. Kalau tidak ada, cari slug yang mengandung kata tersebut
  // Contoh: buka /proyek/buku-tamu, di DB slug-nya "buku-tamu-digital"
  const { data: mirip } = await supabase
    .from("projects")
    .select("*")
    .ilike("slug", `%${slug}%`)
    .limit(1)
    .maybeSingle();

  if (mirip) return mirip;

  if (error) {
    console.error("ERROR AMBIL PROYEK:", error.message);
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await ambilProyek(slug);

  if (!item) {
    return { title: "Proyek tidak ditemukan" };
  }

  return {
    title: item.judul,
    description: item.deskripsi,
    openGraph: {
      title: item.judul,
      description: item.deskripsi,
      url: `/proyek/${item.slug || slug}`,
      type: "article",
    },
  };
}

export default async function DetailProyekPage({ params }) {
  const { slug } = await params;
  const item = await ambilProyek(slug);

  if (!item) {
    notFound();
  }

  let fitur = [];
  try {
    fitur =
      typeof item.fitur === "string"
        ? JSON.parse(item.fitur)
        : item.fitur || [];
  } catch {
    fitur = [];
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/proyek"
        className="text-sm font-semibold text-primary hover:underline"
      >
        &larr; Kembali ke daftar proyek
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-primary md:text-4xl">
        {item.judul}
      </h1>

      <div className="mt-3 flex items-center gap-3">
        <Badge>{item.kategori}</Badge>
        <span className="text-muted-foreground">Dibuat di {item.minggu}</span>
      </div>

      <p className="mt-6 text-lg">{item.deskripsi}</p>

      <Separator className="my-8" />

      <h2 className="text-2xl font-bold text-primary">Yang Saya Pelajari</h2>
      <ul className="mt-3 list-disc pl-5">
        {fitur.map((f, index) => (
          <li key={index}>{f}</li>
        ))}
      </ul>
    </main>
  );
}