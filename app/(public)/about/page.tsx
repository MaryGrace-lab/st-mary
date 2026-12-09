// app/(public)/about/page.tsx
import PageHeader from "@/components/layout/PageHeader";
import AboutContent from "./AboutContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The history, mission and clergy of St. Mary Catholic Church, Obe Quarter, Sapele Road, Benin City, a parish of the Catholic Archdiocese of Benin City.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader />
      <AboutContent />
    </>
  );
}