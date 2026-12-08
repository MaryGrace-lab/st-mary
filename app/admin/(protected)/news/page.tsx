import { prisma } from "@/lib/prisma";
import NewsManager from "./NewsManager";

export default async function AdminNewsPage() {
  const news = await prisma.parishNews.findMany({
  orderBy: [{ position: "asc" }, { createdAt: "desc" }],
});

  return (
    <div>
      <h1 className="text-3xl font-black text-blue-900 mb-8">Parish News</h1>
      <NewsManager news={news} />
    </div>
  );
}