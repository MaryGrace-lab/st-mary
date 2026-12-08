"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Share2 } from "lucide-react";

type News = { id: string; title: string; summary: string; date: string };

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

function Page({ item }: { item?: News }) {
  return (
    <div className="flex h-full w-full flex-col overflow-y-auto border border-[#e8dcc0] bg-[#fdf9ee] p-6 md:p-10">
      {item ? (
        <>
          <p className="text-xs font-bold uppercase tracking-widest text-gold-600">
            {formatDate(item.date)}
          </p>
          <h3 className="mt-3 text-2xl font-bold text-blue-900">{item.title}</h3>
          <span className="mt-3 block h-px w-12 shrink-0 bg-gold-500" />
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-gray-700">
            {item.summary}
          </p>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${item.title}\n\n${item.summary}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-sm font-bold text-blue-900 hover:underline"
          >
            <Share2 className="h-4 w-4" /> Share on WhatsApp
          </a>
        </>
      ) : (
        <p className="m-auto text-center italic text-gray-400">More news coming soon</p>
      )}
    </div>
  );
}

export default function ParishNewsSection() {
  const [news, setNews] = useState<News[]>([]);
  const [wide, setWide] = useState(false);
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState<{ to: number; dir: 1 | -1 } | null>(null);
  const [touchX, setTouchX] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetch("/api/parish-news")
      .then((res) => (res.ok ? res.json() : []))
      .then(setNews)
      .catch(() => setNews([]));

    const query = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setWide(query.matches);
      setIndex(0);
      setFlip(null);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (news.length === 0) return null;

  const perView = wide ? 2 : 1;

  function turn(dir: 1 | -1) {
    const to = index + dir * perView;
    if (flip || to < 0 || to >= news.length) return;
    if (reduceMotion) setIndex(to);
    else setFlip({ to, dir });
  }

  const forward = flip?.dir === 1;
  const backward = flip?.dir === -1;
  const face = "absolute inset-0 [backface-visibility:hidden]";
  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full bg-blue-900 text-white disabled:opacity-30";

  return (
    <section className="bg-[#faf7f0] py-10 lg:py-14">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-blue-900 lg:text-4xl">Parish News</h2>
          <div className="gold-divider mt-3" />
        </div>

        {/* Book cover */}
        <div className="mt-8 rounded-xl bg-gray-900 p-2 shadow-2xl md:p-4">
          <div
            className="relative h-[30rem] [perspective:2000px]"
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const move = e.changedTouches[0].clientX - touchX;
              if (Math.abs(move) > 50) turn(move < 0 ? 1 : -1);
            }}
          >
            {wide ? (
              <div className="grid h-full grid-cols-2 grid-rows-1">
                <Page item={news[backward ? flip!.to : index]} />
                <Page item={news[forward ? flip!.to + 1 : index + 1]} />
              </div>
            ) : (
              <Page item={news[forward ? flip!.to : index]} />
            )}

            {/* The turning page */}
            {flip && (
              <motion.div
                key={`${index}-${flip.to}`}
                className={`absolute top-0 h-full [transform-style:preserve-3d] ${
                  wide
                    ? forward ? "left-1/2 w-1/2 origin-left" : "left-0 w-1/2 origin-right"
                    : "left-0 w-full origin-left"
                }`}
                initial={{ rotateY: !wide && backward ? -100 : 0 }}
                animate={{ rotateY: wide ? -180 * flip.dir : forward ? -100 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                onAnimationComplete={() => {
                  setIndex(flip.to);
                  setFlip(null);
                }}
              >
                <div className={face}>
                  <Page
                    item={news[wide ? (forward ? index + 1 : index) : forward ? index : flip.to]}
                  />
                </div>
                {wide && (
                  <div className={`${face} [transform:rotateY(180deg)]`}>
                    <Page item={news[forward ? flip.to : flip.to + 1]} />
                  </div>
                )}
              </motion.div>
            )}

            {/* Spine */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/15 to-transparent md:block" />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-6">
          <button className={arrow} onClick={() => turn(-1)} disabled={index === 0} aria-label="Previous page">
            <ChevronLeft />
          </button>
          <p className="text-sm text-gray-600">
            {index + 1}
            {wide && index + 1 < news.length ? `–${index + 2}` : ""} of {news.length}
          </p>
          <button className={arrow} onClick={() => turn(1)} disabled={index + perView >= news.length} aria-label="Next page">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
