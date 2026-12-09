// app/(public)/ministries/page.tsx
import PageHeader from "@/components/layout/PageHeader";
import MinistriesContent from "./MinistriesContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ministries & Societies",
  description:
    "Discover the ministries and societies of St. Mary Catholic Church, Obe Quarter, Benin City, and find a way to serve and grow in faith.",
  alternates: { canonical: "/ministries" },
};

export default function MinistriesPage() {
  return (
    <>
      <PageHeader />
      <MinistriesContent />
    </>
  );
}