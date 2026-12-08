// app/(public)/news/[id]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

const SITE = "https://www.stmaryobe.org";

type Props = { params: Promise<{ id: string }> };

const getNews = (id: string) => prisma.parishNews.findUnique({ where: { id } });

// This is what WhatsApp reads to build the preview
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const news = await getNews((await params).id);
  if (!news) return { title: "News not found" };

  const description = news.summary.slice(0, 150);
  const images = [`${SITE}${news.imageUrl ?? "/og-image.jpg"}`];

  return {
    title: news.title,
    description,
    alternates: { canonical: `${SITE}/news/${news.id}` },
    openGraph: {
      type: "article",
      url: `${SITE}/news/${news.id}`,
      title: news.title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: news.title, description, images },
  };
}

export default async function NewsPage({ params }: Props) {
  const news = await getNews((await params).id);
  if (!news) notFound();

  return (
    <main id="main-content" className="min-h-screen bg-[#faf7f0] px-5 py-10">
      <article className="mx-auto max-w-3xl rounded-xl border border-gold-500 bg-white p-5 shadow-xl md:p-10">
        {news.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={news.imageUrl} alt={news.title} className="mb-6 w-full" />
        )}
        <p className="text-xs font-bold uppercase tracking-widest text-gold-600">
          {news.date.toLocaleDateString("en-GB", {
            day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
          })}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-blue-900">{news.title}</h1>
        <p className="mt-4 whitespace-pre-line leading-relaxed text-gray-700">{news.summary}</p>
        <Link href="/" className="mt-8 inline-block text-sm font-bold text-blue-900 hover:underline">
          ← Back to St. Mary Catholic Church
        </Link>
      </article>
    </main>
  );
}