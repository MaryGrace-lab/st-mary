const FEED = "https://www.vaticannews.va/en.rss.xml";

const clean = (s = "") =>
  s
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .trim();

export async function GET() {
  try {
    const res = await fetch(FEED, { next: { revalidate: 900 } });
    if (!res.ok) return Response.json([]);
    const xml = await res.text();

    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .slice(0, 4)
      .map(([, item]) => ({
        title: clean(item.match(/<title>([\s\S]*?)<\/title>/)?.[1]),
        link: clean(item.match(/<link>([\s\S]*?)<\/link>/)?.[1]),
      }));

    return Response.json(items);
  } catch {
    return Response.json([]);
  }
}