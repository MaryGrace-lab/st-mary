"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function requireAdmin() {
  const session = await auth();
  if (!session || session.user?.role !== "admin") redirect("/admin/login");
}

export async function createNews(formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const date = new Date(String(formData.get("date") ?? ""));
  const image = formData.get("image");

  if (!title || !summary || Number.isNaN(date.getTime())) {
    return { error: "Headline, date and summary are required." };
  }

  let bytes: Uint8Array<ArrayBuffer> | null = null;
  if (image instanceof File && image.size > 0) {
    if (image.type !== "image/jpeg" || image.size > 900_000) {
      return { error: "That image is too large or not supported." };
    }
    bytes = new Uint8Array(await image.arrayBuffer());
  }

  // New items go to the top
  const first = await prisma.parishNews.findFirst({ orderBy: { position: "asc" } });
  const id = crypto.randomUUID();
  await prisma.parishNews.create({
    data: {
      id,
      title,
      summary,
      date,
      position: (first?.position ?? 0) - 1,
      imageUrl: bytes ? `/api/news-image/${id}` : null,
      image: bytes ? { create: { data: bytes } } : undefined,
    },
  });

  revalidatePath("/admin/news");
  return { success: true };
}

export async function deleteNews(id: string) {
  await requireAdmin();
  await prisma.parishNews.delete({ where: { id } }); // banner is removed with it
  revalidatePath("/admin/news");
  return { success: true };
}

export async function reorderNews(ids: string[]) {
  await requireAdmin();
  await prisma.$transaction(
    ids.map((id, position) =>
      prisma.parishNews.update({ where: { id }, data: { position } })
    )
  );
  revalidatePath("/admin/news");
  return { success: true };
}