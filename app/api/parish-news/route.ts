import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const news = await prisma.parishNews.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "desc" }],
  });
  return Response.json(news);
}