// components/sections/HeroSection.tsx

import VideoHero from "@/components/ui/VideoHero";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

interface HeroSectionProps {
  onOpenMobileMenu: () => void;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Catechism", href: "/catechism" },
  { label: "Ministries", href: "/ministries" },
  { label: "Daily Homilies", href: "/homilies" },
  { label: "Mass Booking", href: "/mass-booking" },
  { label: "Give", href: "/give" },
  { label: "Contact", href: "/contact" },
];

export default function HeroSection({ onOpenMobileMenu }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col overflow-hidden">
      <VideoHero />

      {/* Header */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 pt-4 md:px-10 md:pt-6">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.png"
            alt="St. Mary Catholic Church Logo"
            width={400}
            height={400}
            className="h-20 w-20 object-contain sm:h-24 sm:w-24 xl:h-32 xl:w-32"
            priority
          />
        </Link>

        <nav className="hidden items-center whitespace-nowrap rounded-full bg-white/95 p-1.5 shadow-lg backdrop-blur-sm lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.href === "/" ? "page" : undefined}
              className={`rounded-full px-2.5 py-2 text-xs font-semibold transition-colors xl:px-3.5 xl:text-sm ${
                link.href === "/"
                  ? "bg-blue-900 text-white"
                  : "text-blue-900 hover:bg-blue-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-blue-900 shadow-lg lg:hidden"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-8 md:px-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="w-full max-w-3xl"
        >
          <motion.p
            variants={fadeInUp}
            className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-sm"
          >
            <span className="h-px w-10 bg-gold-500" />
            Welcome to
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="text-[clamp(2.5rem,min(8vw,11vh),5.5rem)] font-bold leading-[1.08] tracking-tight text-white drop-shadow-lg"
          >
            St. Mary
            <br />
            Catholic Church
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-4 text-base font-medium text-white sm:text-xl"
          >
            Obe Quarter, Sapele Road, Benin City
          </motion.p>

          <motion.p variants={fadeInUp} className="mt-1 text-sm text-white/75 sm:text-base">
            A parish of the Catholic Archdiocese of Benin City
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#mass-times"
              className="rounded-full bg-white px-8 py-3.5 text-center text-sm font-bold text-gray-900 transition-colors hover:bg-gray-100"
            >
              Mass Times
            </a>
            <a
              href="#daily-homily"
              className="rounded-full border border-white/60 px-8 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Watch Today&apos;s Homily
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Marian verse */}
      <figure className="relative z-10 mx-auto w-full max-w-2xl px-6 pb-8 text-center">
        <span className="mx-auto mb-4 block h-px w-16 bg-gold-500" />
        <blockquote className="text-base italic text-white/90 sm:text-lg">
          &ldquo;Behold the handmaid of the Lord; be it done to me according to thy word.&rdquo;
        </blockquote>
        <figcaption className="mt-2 text-xs uppercase tracking-[0.25em] text-white/60">
          Luke 1:38
        </figcaption>
      </figure>
    </section>
  );
}