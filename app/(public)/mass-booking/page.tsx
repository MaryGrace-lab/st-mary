// app/(public)/mass-booking/page.tsx
import PageHeader from "@/components/layout/PageHeader";
import type { Metadata } from "next";
import MassBookingForm from "./MassBookingForm";

export const metadata: Metadata = {
  title: "Mass Booking – Request a Mass Intention",
  description:
    "Book a Mass intention at St. Mary Catholic Church, Obe Quarter, Benin City: thanksgiving, memorial, healing and more.",
  alternates: { canonical: "/mass-booking" },
};

export default function MassBookingPage() {
  return (
    <>
      <PageHeader />
      <main id="main-content" className="min-h-screen bg-[#faf7f0] pb-14">
        <section className="bg-blue-900 px-5 pb-10 pt-28 text-center md:pt-32 lg:pt-36">
          <h1 className="text-4xl font-bold text-white md:text-5xl">Mass Booking</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Request a Mass for your special intention. Our parish office will confirm it.
          </p>
          <div className="gold-divider mt-4" />
        </section>
        <div className="mx-auto max-w-6xl px-5 pt-8 md:px-10">
          <MassBookingForm />
        </div>
      </main>
    </>
  );
}