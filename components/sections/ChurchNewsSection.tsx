"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Newspaper } from "lucide-react";

const VERITAS_LINK = "https://www.facebook.com/VeritasCommunicationBenin/";

type News = { title: string; link: string };

export default function ChurchNewsSection() {
  const [news, setNews] = useState<News[]>([]);

  useEffect(() => {
    fetch("/api/vatican-news")
      .then((res) => res.json())
      .then(setNews)
      .catch(() => setNews([]));
  }, []);

  return (
    <section className="bg-[#faf7f0] py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">
            The wider Church
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-900 lg:text-4xl">Church News</h2>
          <div className="gold-divider mt-3" />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-5">
          {/* Vatican headlines */}
          <div className="rounded-xl border border-gold-500/50 bg-white p-6 shadow-lg md:col-span-3">
            <h3 className="border-b-4 border-double border-gold-500 pb-3 text-center text-2xl font-bold text-blue-900">
              Vatican News
            </h3>

            {news.length === 0 ? (
              <p className="py-8 text-center text-sm text-gray-500">
                Visit Vatican News for the latest headlines.
              </p>
            ) : (
              <ol className="divide-y divide-gray-100">
                {news.map((item, i) => (
                  <li key={item.link}>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 py-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500 text-sm font-bold text-gold-600 transition-colors group-hover:bg-blue-900 group-hover:text-white">
                        {i + 1}
                      </span>
                      <span className="flex-1 font-medium text-gray-800 group-hover:text-blue-900">
                        {item.title}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-gold-600" />
                    </a>
                  </li>
                ))}
              </ol>
            )}

            <a
              href="https://www.vaticannews.va/en.html"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-bold text-blue-900 hover:underline"
            >
              More from Vatican News →
            </a>
          </div>

          {/* Archdiocese feature */}
          <aside className="rounded-xl bg-blue-900 p-2 shadow-xl md:col-span-2">
            <div className="flex h-full flex-col items-center justify-center rounded-lg border border-gold-500 p-6 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-500 text-gold-400">
                <Newspaper className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-2xl font-bold text-white">
                From the Catholic Archdiocese of Benin City
              </h3>
              <span className="mt-4 block h-px w-12 bg-gold-500" />
              <p className="mt-4 text-sm text-white/80">
                News and updates from Veritas Communication Benin.
              </p>
              <a
                href={VERITAS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 rounded-full bg-white text-center px-6 py-3 text-sm font-bold text-blue-900 hover:bg-blue-50"
              >
                Visit Veritas Communication Benin →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}