"use client";

import Image from "next/image";
import Link from "next/link";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Church, Heart } from "lucide-react";
import ClergySection from "@/components/sections/ClergySection";

// ── Animated Counter for "Parish By The Numbers" ──
function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.max(1, Math.floor(end / (duration / 16)));
    const timer = setInterval(() => {
      const next = start + step;
      if (next >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(next);
        start = next;
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// ── Gallery images ──
const galleryImages = [
  { src: "/father.jpeg", alt: "Parish Priest" },
  { src: "/altar.png", alt: "Church altar" },
  { src: "/altar-server.jpeg", alt: "Altar-server"},
  { src: "/choir.jpg", alt: "choir"},
  { src: "/lector.jpg", alt: "Mass celebration" },
  { src: "/at-mass3.jpeg", alt: "Mass celebration" },
  { src: "/at-mass2.jpeg", alt: "Mass celebration" },
  { src: "/at-mass1.jpeg", alt: "Mass celebration" },
  { src: "/holy-mass.jpeg", alt: "Holy Mass" },
];

const values = [
  { icon: Church, title: "Worship", text: "We gather to celebrate the Holy Mass and the sacraments, giving glory to God as one parish family." },
  { icon: Heart, title: "Service", text: "Inspired by Christ’s love, we reach out to the poor, the sick and the marginalised in our community." },
  { icon: BookOpen, title: "Formation", text: "We nurture lifelong faith through catechesis, Bible study and spiritual retreats for all ages." },
];

const stats = [
  { label: "Parishioners", value: 1200, suffix: "+" },
  { label: "Mass Centres", value: 3, suffix: "" },
  { label: "Ministries", value: 25, suffix: "+" },
  { label: "Volunteers", value: 150, suffix: "+" },
];

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-blue-900 lg:text-4xl">{children}</h2>
      <div className="gold-divider mt-3" />
    </div>
  );
}

export default function AboutContent() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = galleryImages.length;
  const go = (step: number) => setIndex((i) => (i + step + total) % total);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 5000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const arrow = "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-blue-900 shadow-lg";

  return (
    <main id="main-content" className="bg-white">
      {/* Banner */}
      <section className="relative flex min-h-[26rem] items-center justify-center overflow-hidden px-5 pb-10 pt-32 text-center">
        <Image src="/altar.png" alt="" fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">About St. Mary</p>
          <h1 className="mt-3 text-4xl font-bold text-white md:text-6xl">About Our Parish</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
            A community rooted in faith, growing in love, and serving the Lord in Obe Quarter, Benin City.
          </p>
          <div className="gold-divider mt-5" />
        </div>
      </section>

      {/* Welcome and photo gallery */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-10 lg:grid-cols-2">
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="rounded-xl border-2 border-gold-500 p-2 shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                {galleryImages.map((img, i) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
                <button onClick={() => go(-1)} aria-label="Previous photo" className={`left-3 ${arrow}`}>
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={() => go(1)} aria-label="Next photo" className={`right-3 ${arrow}`}>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <p className="mt-3 text-center text-sm text-gray-500">{index + 1} of {total}</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">A message from our priest</p>
            <h2 className="mt-3 text-3xl font-bold text-blue-900 lg:text-4xl">Welcome to St. Mary Catholic Church</h2>
            <p className="mt-5 leading-relaxed text-gray-600">
              In the name of the clergy, religious, and lay faithful of the Catholic Archdiocese of
              Benin City, I welcome you to St. Mary Catholic Church, Obe Quarter. As your shepherd,
              I encourage every parishioner to remain steadfast in faith, devoted to the sacraments,
              and committed to the mission of spreading the Gospel of our Lord Jesus Christ through
              love and service to one another.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              Whether you are a long-time member or visiting for the first time, we are delighted to
              have you with us. Our parish is a place where you can encounter Christ, grow in your
              faith, and find a family of believers who will walk with you on your spiritual journey.
            </p>
            <div className="mt-5 border-l-4 border-gold-500 pl-4">
              <p className="font-bold italic text-blue-900">Rev. Fr. Alphonsus Eromosele Ahiaegbe</p>
              <p className="text-sm text-gray-500">Parish Priest</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and values */}
      <section className="bg-[#faf7f0] py-10 lg:py-14">
        <div className="mx-auto max-w-5xl px-5 md:px-10">
          <Heading>Our Mission &amp; Values</Heading>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <article key={title} className="mx-auto w-full max-w-sm rounded-b-2xl rounded-t-[9rem] border border-gold-500 bg-white px-6 pb-8 pt-10 text-center shadow-md">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-900 text-gold-400">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-blue-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-blue-900 lg:text-4xl">Our History</h2>
            <span className="mt-3 block h-0.5 w-20 bg-gold-500" />
            <p className="mt-5 leading-relaxed text-gray-600">
              St. Mary Catholic Church was founded to serve the spiritual needs of the faithful in
              Obe Quarter and its surrounding communities. Over the years, through the dedication of
              our priests and the generosity of our parishioners, we have grown from a small mission
              station into a vibrant parish with three Mass centres.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              Today, our parish continues to be a beacon of faith, offering the sacraments, religious
              education, and charitable outreach programmes that touch countless lives. We remain
              committed to the evangelising mission entrusted to us by the Catholic Archdiocese of
              Benin City.
            </p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {["All Saints", "St. Mary", "St. Joseph"].map((centre) => (
                <li key={centre} className="rounded-full border border-gold-500 px-4 py-1.5 text-sm font-bold text-blue-900">
                  {centre}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border-2 border-gold-500 p-2 shadow-xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src="/holy-mass.jpeg" alt="Holy Mass at St. Mary" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <ClergySection />

      {/* Numbers */}
      <section className="bg-blue-900 py-10 lg:py-14">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-10">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">Parish By The Numbers</h2>
          <div className="gold-divider mt-3" />
          <dl className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-gold-500 p-5">
                <dd className="text-4xl font-bold text-gold-400 md:text-5xl">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-2 text-sm text-white/80">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Scripture */}
      <section className="bg-[#faf7f0] px-5 py-10 lg:py-14">
        <figure className="mx-auto max-w-3xl border-y-4 border-double border-gold-500 py-8 text-center">
          <blockquote className="text-2xl italic leading-snug text-blue-900 md:text-3xl">
            &ldquo;Unless the Lord builds the house, the builders labour in vain.&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-xs uppercase tracking-[0.3em] text-gold-600">Psalm 127:1</figcaption>
        </figure>
      </section>

      {/* Invitation */}
      <section className="relative overflow-hidden px-5 py-14 text-center">
        <Image src="/altar.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Come Worship With Us</h2>
          <p className="mt-3 text-lg text-white/85">Join us this Sunday and become part of our parish family.</p>
          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/mass-booking" className="rounded-full bg-white px-8 py-3.5 font-bold text-blue-900 hover:bg-blue-50">
              Book a Mass
            </Link>
            <Link href="/contact" className="rounded-full border-2 border-gold-500 px-8 py-3.5 font-bold text-white hover:bg-white/10">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}