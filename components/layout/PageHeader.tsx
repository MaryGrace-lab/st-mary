"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import MobileMenu from "@/components/ui/MobileMenu";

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

export default function PageHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed left-0 top-0 z-30 w-full border-b-2 border-gold-500 bg-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 md:px-10">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-gold-500 sm:h-16 sm:w-16">
              <Image
                src="/logo.png"
                alt="St. Mary Catholic Church Logo"
                fill
                sizes="5rem"
                className="object-cover object-top"
                priority
              />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-base font-bold text-blue-900 xl:text-xl">
                St. Mary Catholic Church
              </span>
              <span className="block truncate text-xs text-gray-500">
                Obe Quarter, Sapele Road, Benin City
              </span>
            </span>
          </Link>

          <nav className="hidden shrink-0 items-center whitespace-nowrap lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`rounded-full px-2 py-2 text-xs font-semibold transition-colors xl:px-3 xl:text-sm ${
                  pathname === link.href
                    ? "bg-blue-900 text-white"
                    : "text-blue-900 hover:bg-blue-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-900/10 text-blue-900 lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}