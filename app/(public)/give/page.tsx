// app/(public)/give/page.tsx
import PageHeader from "@/components/layout/PageHeader";
import GiveContent from "./GiveContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Give – Support Our Parish",
  description:
    "Give to St. Mary Catholic Church, Obe, Benin City: Sunday offertory, tithe, building project and charity, by bank transfer.",
  alternates: { canonical: "/give" },
};

export default function GivePage() {
  return (
    <>
      <PageHeader />
      <GiveContent />
    </>
  );
}