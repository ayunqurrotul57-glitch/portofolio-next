import { Star } from "lucide-react";
import Link from "next/link";
import Hero from "@/components/Hero";
import KartuProyek from "@/components/KartuProyek";
import SkillCard from "@/components/SkillCard";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function Home() {
  const { data: skills } = await supabase
    .from("skills")
    .select("*")
    .order("id");

  const { data: proyekTerbaru } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  const { data: testimonials } = await supabase
    .from("testimonials")
    .select("*")
    .order("id");

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Qurrotul A'yun"
        tagline="Siswi kelas XI SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      {/* Bagian Keahlian */}
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Keahlian</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {skills &&
            skills.map((skill) => (
              <SkillCard key={skill.id} nama={skill.nama} level={skill.level} />
            ))}
        </div>
      </section>

      {/* Bagian Proyek Terbaru */}
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Proyek Terbaru</h2>
        {proyekTerbaru && proyekTerbaru.length === 0 && (
          <p className="text-muted-foreground">Belum ada proyek terbaru.</p>
        )}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {proyekTerbaru &&
            proyekTerbaru.map((proyek) => (
              <KartuProyek key={proyek.id} proyek={proyek} />
            ))}
        </div>

        <Link
          href="/proyek"
          className={buttonVariants({ size: "lg", className: "mt-6" })}
        >
          Lihat semua proyek
        </Link>
      </section>

      {/* Bagian Testimoni (BARU DITAMBAHKAN) */}
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Testimoni</h2>
        {testimonials && testimonials.length === 0 && (
          <p className="text-muted-foreground">Belum ada testimoni.</p>
        )}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials &&
            testimonials.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <CardTitle className="text-lg text-primary">
                    {item.nama}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{item.peran}</p>
                </CardHeader>
                <CardContent>
                  <div
                    className="flex gap-1"
                    role="img"
                    aria-label={`Rating ${item.rating} dari 5`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={
                          n <= (item.rating || 5)
                            ? "size-4 fill-yellow-400 text-yellow-400"
                            : "size-4 text-muted-foreground"
                        }
                      />
                    ))}
                  </div>
                  <p className="mt-2">&ldquo;{item.isi}&rdquo;</p>
                </CardContent>
              </Card>
            ))}
        </div>
      </section>
    </main>
  );
}