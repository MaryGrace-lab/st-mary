"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Copy, CheckCircle } from "lucide-react";
import { markPaymentInitiated } from "@/lib/actions/mass-booking";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";

interface Booking {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  intentionType: string;
  location: string;
  bookDate: Date;
  massTime: string | null;
  amount: number;
  reference: string;
}

const CHURCH_BANK_DETAILS = {
  bankName: "Zenith Bank",
  accountName: "St. Mary Catholic Church, Obe",
  accountNumber: "1015256219",
};

export default function CheckoutClient({ booking }: { booking: Booking }) {
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirmPayment = async () => {
    setLoading(true);
    try {
      await markPaymentInitiated(booking.id);
      setConfirmed(true);
      toast.success("Thank you! The parish office will confirm your booking shortly.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast.success("Copied!");
      } else {
        // Fallback for older browsers / non‑HTTPS (e.g., network IP)
        const textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        toast.success("Copied!");
      }
    } catch (error) {
      console.error("Copy failed:", error);
      toast.error("Could not copy. Please copy manually.");
    }
  };
  const intention = booking.intentionType
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/^./, (l) => l.toUpperCase());
  const total = `₦${booking.amount.toLocaleString()}`;
  const rows = [
    ["Name", booking.name],
    ["Intention", intention],
    ["Mass", booking.location],
    [
      "Date",
      new Date(booking.bookDate).toLocaleDateString("en-GB", {
        weekday: "long", day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC",
      }),
    ],
  ];
  const copyButton = "inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-blue-900 hover:bg-blue-50";

  return (
    <>
      <PageHeader />
      <main id="main-content" className="min-h-screen bg-[#faf7f0] px-5 pb-14 pt-28 lg:pt-36">
        {confirmed ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-gold-500 bg-white p-8 text-center shadow-xl">
            <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
            <h1 className="mt-4 text-2xl font-bold text-blue-900">Payment information received</h1>
            <p className="mt-3 text-gray-600">
              The parish office will check your transfer and confirm your booking.
            </p>
            <p className="mt-5 text-sm text-gray-500">Please share your receipt with the secretary:</p>
            <a
              href="https://wa.me/2348125263186?text=I%20have%20made%20a%20payment%20for%20my%20mass%20booking.%20Here%20is%20my%20receipt."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800"
            >
              Share receipt on WhatsApp
            </a>
            <div className="mt-5">
              <Link href="/" className="text-sm font-bold text-blue-900 hover:underline">Return home</Link>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            <h1 className="text-center text-3xl font-bold text-blue-900">Complete your payment</h1>
            <div className="gold-divider mt-3" />

            <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-gold-500/50 bg-white p-6 shadow-lg">
                <h2 className="text-xl font-bold text-blue-900">Booking summary</h2>
                <dl className="mt-3 divide-y divide-gray-100 text-sm">
                  {rows.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 py-3">
                      <dt className="text-gray-500">{label}</dt>
                      <dd className="text-right font-bold text-blue-900">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl bg-blue-900 p-2 shadow-xl">
                <div className="rounded-xl border border-gold-500 p-6 text-center text-white">
                  <p className="text-sm text-white/70">Amount to pay</p>
                  <p className="text-3xl font-bold text-gold-400">{total}</p>
                  <p className="mt-5 text-sm text-white/70">
                    {CHURCH_BANK_DETAILS.bankName} · {CHURCH_BANK_DETAILS.accountName}
                  </p>
                  <p className="mt-1 text-3xl font-bold tracking-widest">{CHURCH_BANK_DETAILS.accountNumber}</p>
                  <button type="button" className={`mt-3 ${copyButton}`}
                    onClick={() => copyToClipboard(CHURCH_BANK_DETAILS.accountNumber)}>
                    <Copy className="h-4 w-4" /> Copy number
                  </button>
                  <p className="mt-5 text-sm text-white/70">Use this reference as your narration</p>
                  <p className="mt-1 break-all font-bold">{booking.reference}</p>
                  <button type="button" className={`mt-3 ${copyButton}`}
                    onClick={() => copyToClipboard(booking.reference)}>
                    <Copy className="h-4 w-4" /> Copy reference
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirmPayment}
              disabled={loading}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-blue-900 py-3.5 font-bold text-white hover:bg-blue-800 disabled:opacity-70"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              {loading ? "Processing…" : "I've made this payment"}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">
              Click only after your transfer. The parish office will verify it.
            </p>
          </div>
        )}
      </main>
    </>
  );
}