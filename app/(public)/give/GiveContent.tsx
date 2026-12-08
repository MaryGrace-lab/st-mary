"use client";

import { useState } from "react";
import { AlertCircle, Banknote, CheckCircle, Copy, Heart, Home, Loader2 } from "lucide-react";
import { notifyDonation } from "@/lib/actions/give";
import { toast } from "sonner";

const BANK_DETAILS = {
  bankName: "Zenith Bank",
  accountName: "St. Mary Catholic Church, Obe",
  accountNumber: "1015256219",
};

const supports = [
  { icon: Heart, title: "Sunday Offertory", value: "Sunday Offertory", text: "Sustain our worship and daily parish life." },
  { icon: Banknote, title: "Tithe", value: "Tithe", text: "Return to God a share of what He has given." },
  { icon: Home, title: "Building Project", value: "Building Project", text: "Care for and develop the house of God." },
];

const purposes = [
  "Sunday Offertory", "Tithe", "Building Project", "Thanksgiving Offering",
  "Mission Appeal", "Charity Donation", "Parish Development Fund", "Other",
];

const quickAmounts = [1000, 2000, 5000, 10000];

const field =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-200";

const emptyForm = { name: "", email: "", amount: "", purpose: "", message: "", honeypot: "" };

export default function GiveContent() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const update = (key: keyof typeof emptyForm, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(BANK_DETAILS.accountNumber);
      toast.success("Account number copied!");
    } catch {
      toast.error("Could not copy. Please copy it manually.");
    }
  }

  function chooseSupport(value: string) {
    update("purpose", value);
    document.getElementById("give-now")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const result = await notifyDonation({ ...form, amount: Number(form.amount) });
      if (result.success) {
        setStatus("success");
        setForm(emptyForm);
      } else {
        setErrorText(result.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorText("Something went wrong. Please try again later.");
      setStatus("error");
    }
  }

  return (
    <main id="main-content" className="min-h-screen bg-white">
      {/* Banner */}
      <section className="bg-blue-900 px-5 pb-10 pt-28 text-center md:pt-32 lg:pt-36">
        <h1 className="text-4xl font-bold text-white md:text-5xl">Give</h1>
        <p className="mt-3 text-lg italic text-white/90">&ldquo;God loves a cheerful giver.&rdquo;</p>
        <p className="mt-1 text-xs uppercase tracking-[0.3em] text-gold-500">2 Corinthians 9:7</p>
      </section>

      {/* Steps */}
      <ol className="mx-auto grid max-w-4xl gap-4 px-5 py-8 text-center sm:grid-cols-3">
        {["Transfer your gift", "Notify the parish", "Receive our thanks and prayers"].map((step, i) => (
          <li key={step} className="flex flex-col items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold-500 font-bold text-blue-900">
              {i + 1}
            </span>
            <span className="text-sm font-medium text-gray-700">{step}</span>
          </li>
        ))}
      </ol>

      {/* Bank card and form */}
      <section id="give-now" className="scroll-mt-28 bg-[#faf7f0] py-10 lg:py-14">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 md:px-10 lg:grid-cols-2">
          <div className="rounded-2xl bg-blue-900 p-2 shadow-xl">
            <div className="rounded-xl border border-gold-500 p-6 text-center md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">Bank transfer</p>
              <p className="mt-6 text-sm text-white/70">Account number</p>
              <p className="mt-1 text-4xl font-bold tracking-widest text-white">
                {BANK_DETAILS.accountNumber}
              </p>
              <button
                type="button"
                onClick={copyAccount}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-blue-900 hover:bg-blue-50"
              >
                <Copy className="h-4 w-4" /> Copy number
              </button>
              <div className="mt-6 border-t border-gold-500/40 pt-4">
                <p className="font-bold text-white">{BANK_DETAILS.accountName}</p>
                <p className="text-sm text-white/70">{BANK_DETAILS.bankName}</p>
              </div>
              <p className="mt-6 text-sm text-white/80">
                Use your name and purpose as the narration. Please confirm the account
                name before you send.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gold-500/50 bg-white p-6 shadow-lg md:p-8">
            <h2 className="text-2xl font-bold text-blue-900">Notify us of your donation</h2>

            {status === "success" && (
              <p role="status" className="mt-4 flex gap-2 rounded-lg bg-green-50 p-4 text-sm text-green-800">
                <CheckCircle className="h-5 w-5 shrink-0" />
                Thank you! The parish office will acknowledge your donation. God bless you.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="mt-4 flex gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-800">
                <AlertCircle className="h-5 w-5 shrink-0" />
                {errorText}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-sm font-medium text-gray-700">
              {/* Hidden trap for spam bots */}
              <input
                type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden"
                value={form.honeypot} onChange={(e) => update("honeypot", e.target.value)}
              />

              <label className="block">
                Amount (₦) *
                <input type="number" min={100} required placeholder="5000" className={field}
                  value={form.amount} onChange={(e) => update("amount", e.target.value)} />
              </label>
              <div className="flex flex-wrap gap-2">
                {quickAmounts.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => update("amount", String(a))}
                    className={`rounded-full border px-4 py-1.5 ${
                      form.amount === String(a)
                        ? "border-blue-900 bg-blue-900 text-white"
                        : "border-gray-300 text-blue-900 hover:border-blue-900"
                    }`}
                  >
                    ₦{a.toLocaleString()}
                  </button>
                ))}
              </div>

              <label className="block">
                Purpose
                <select className={field} value={form.purpose} onChange={(e) => update("purpose", e.target.value)}>
                  <option value="">Select purpose…</option>
                  {purposes.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  Full name *
                  <input required maxLength={100} placeholder="e.g., John Omoregie" className={field}
                    value={form.name} onChange={(e) => update("name", e.target.value)} />
                </label>
                <label className="block">
                  Email (optional)
                  <input type="email" maxLength={150} placeholder="you@example.com" className={field}
                    value={form.email} onChange={(e) => update("email", e.target.value)} />
                </label>
              </div>

              <label className="block">
                Message (optional)
                <textarea rows={2} maxLength={500} className={field}
                  value={form.message} onChange={(e) => update("message", e.target.value)} />
              </label>

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-900 py-3 font-bold text-white hover:bg-blue-800 disabled:opacity-70"
              >
                {status === "loading" && <Loader2 className="h-5 w-5 animate-spin" />}
                {status === "loading" ? "Sending…" : "I've made this donation"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Why we give */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-10">
          <h2 className="text-3xl font-bold text-blue-900 lg:text-4xl">Why We Give</h2>
          <div className="gold-divider mt-3" />
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-gray-600">
            Giving is an act of worship and trust in God. Your gifts maintain our church,
            support our priests, fund charitable outreach and spread the Gospel.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {supports.map(({ icon: Icon, title, value, text }) => (
              <button
                key={value}
                type="button"
                onClick={() => chooseSupport(value)}
                className="flex flex-col items-center rounded-2xl border border-gold-500 bg-[#fdf9ee] p-6 hover:shadow-xl"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-900 text-gold-400">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-4 text-lg font-bold text-blue-900">{title}</span>
                <span className="mt-2 text-sm text-gray-600">{text}</span>
                <span className="mt-4 text-sm font-bold text-gold-600">Give to this →</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}