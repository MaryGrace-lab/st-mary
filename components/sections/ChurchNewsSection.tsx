"use client";

import { useEffect, useState } from "react";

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
    <section className="bg-stone-50 py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold text-gray-900">Vatican News</h2>
          <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
            {news.map((item) => (
              <li key={item.link}>
                <a href={item.link} target="_blank" rel="noopener noreferrer"
                   className="block py-4 font-medium text-gray-900 hover:underline">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
          <a href="https://www.vaticannews.va/en.html" target="_blank" rel="noopener noreferrer"
             className="mt-4 inline-block text-sm font-bold text-gray-900 underline">
            More from Vatican News
          </a>
        </div>

        <aside className="border-t-2 border-gold-500 pt-5">
          <h2 className="text-2xl font-bold text-gray-900">From the Catholic Archdiocese of Benin City</h2>
          <p className="mt-3 text-gray-600">News and updates from Veritas Communication Benin.</p>
          <a href="https://www.facebook.com/VeritasCommunicationBenin/" target="_blank" rel="noopener noreferrer"
             className="mt-5 inline-block rounded-full border border-gray-900 px-6 py-3 text-sm font-bold text-gray-900 hover:bg-gray-900 hover:text-white">
            Visit Veritas Communication Benin
          </a>
        </aside>
      </div>
    </section>
  );
}