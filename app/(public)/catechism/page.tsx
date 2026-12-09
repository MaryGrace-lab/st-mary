// app/(public)/catechism/page.tsx
import PageHeader from "@/components/layout/PageHeader";
import CatechismContent from "./CatechismContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catholic Catechism – Sacraments, Commandments & Virtues",
  description:
    "Learn the teachings of the Catholic faith: the sacraments, the Ten Commandments, the virtues and the holy mysteries, from St. Mary Catholic Church, Obe, Benin City.",
  alternates: { canonical: "/catechism" },
};

export default function CatechismPage() {
  return (
    <>
      <PageHeader />
      <main id="main-content" className="min-h-screen bg-gray-50 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          {/* Hero Heading */}
          <div className="text-center mb-12 pt-5">
            <h1 className="text-4xl md:text-5xl font-black text-blue-900">Catechism</h1>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              The teachings of the Catholic faith — from the Sacraments to the Commandments,
              Virtues, and Holy Mysteries. Click any section to learn more.
            </p>
            <div className="mt-6 w-20 h-1 bg-gold-500 mx-auto rounded-full" />
          </div>

          {/* Interactive Tabbed Content */}
          <CatechismContent />
        </div>
      </main>
    </>
  );
}