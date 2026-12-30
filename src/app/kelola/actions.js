"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sudahMasuk } from "@/lib/pin";
import { supabaseAdmin } from "@/lib/supabase-admin";

function ambilDataProyek(formData) {
  const fiturMentah = String(formData.get("fitur") || "");
  const fitur = fiturMentah
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    judul: String(formData.get("judul") || "").trim(),
    slug: String(formData.get("slug") || "").trim(),
    kategori: String(formData.get("kategori") || "").trim(),
    minggu: String(formData.get("minggu") || "").trim(),
    deskripsi: String(formData.get("deskripsi") || "").trim(),
    fitur,
    gambar_url: String(formData.get("gambar_url") || "").trim(),
  };
}

export async function masukKelola(prevState, formData) {
  const pin = String(formData.get("pin") || "").trim();
  const pinBenar = process.env.ADMIN_PIN;

  if (!pin) {
    return { error: "PIN wajib diisi." };
  }

  if (!pinBenar || pin !== pinBenar) {
    return { error: "PIN salah." };
  }

  const cookieStore = await cookies();
  cookieStore.set("pin_admin", pinBenar, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  revalidatePath("/kelola");
  redirect("/kelola");
}

export async function keluarKelola() {
  const cookieStore = await cookies();
  cookieStore.delete("pin_admin");
  revalidatePath("/kelola");
  redirect("/kelola");
}

export async function sematkanPesan(formData) {
  const id = formData.get("id");
  const sematkan = formData.get("sematkan") === "ya";

  await supabaseAdmin
    .from("buku_tamu")
    .update({ disematkan: sematkan })
    .eq("id", id);

  revalidatePath("/kelola");
  revalidatePath("/buku-tamu");
}

export async function hapusPesan(formData) {
  const id = formData.get("id");

  await supabaseAdmin.from("buku_tamu").delete().eq("id", id);

  revalidatePath("/kelola");
  revalidatePath("/buku-tamu");
}

export async function hapusProyek(formData) {
  const id = formData.get("id");

  await supabaseAdmin.from("projects").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/proyek");
  revalidatePath("/kelola");
}

export async function tambahProyek(prevState, formData) {
  if (!(await sudahMasuk())) {
    redirect("/kelola");
  }

  const data = ambilDataProyek(formData);

  if (!data.judul || !data.slug) {
    return {
      error: "Judul dan slug wajib diisi.",
      proyek: { ...data, id: "" },
    };
  }

  if (/\s/.test(data.slug)) {
    return {
      error: "Slug tidak boleh mengandung spasi.",
      proyek: { ...data, id: "" },
    };
  }

  const { error } = await supabaseAdmin.from("projects").insert(data);

  if (error) {
    return {
      error: `Gagal menambah proyek: ${error.message}`,
      proyek: { ...data, id: "" },
    };
  }

  revalidatePath("/");
  revalidatePath("/proyek");
  revalidatePath("/kelola");
  redirect("/kelola");
}

export async function ubahProyek(prevState, formData) {
  if (!(await sudahMasuk())) {
    redirect("/kelola");
  }

  const id = String(formData.get("id") || "").trim();
  const data = ambilDataProyek(formData);

  if (!data.judul || !data.slug) {
    return {
      error: "Judul dan slug wajib diisi.",
      proyek: { ...data, id },
    };
  }

  if (/\s/.test(data.slug)) {
    return {
      error: "Slug tidak boleh mengandung spasi.",
      proyek: { ...data, id },
    };
  }

  const { error } = await supabaseAdmin
    .from("projects")
    .update(data)
    .eq("id", id);

  if (error) {
    return {
      error: `Gagal mengubah proyek: ${error.message}`,
      proyek: { ...data, id },
    };
  }

  revalidatePath("/");
  revalidatePath("/proyek");
  revalidatePath(`/proyek/${data.slug}`);
  revalidatePath("/kelola");
  redirect("/kelola");
}