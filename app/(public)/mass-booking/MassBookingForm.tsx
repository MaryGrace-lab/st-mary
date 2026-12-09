"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CalendarDays, Loader2 } from "lucide-react";
import { sendMassBooking } from "@/lib/actions/mass-booking";
import { ALL_MASSES, massesForDay } from "@/lib/masses";


const intentions = {
  THANKSGIVING: "Thanksgiving",
  ANNIVERSARY: "Anniversary",
  BIRTHDAY: "Birthday",
  SPECIAL_INTENTIONS: "Special Intentions",
  MEMORIAL: "Memorial Mass",
  SOULS_DEPARTED: "Souls of the Faithful Departed",
  CHILD_DEDICATION: "Child Dedication",
  HEALING: "Healing",
  OTHER: "Other",
} as const;

// YYYY-MM-DD in the visitor's local time
const dayString = (offset = 0) =>
  new Date(Date.now() + offset * 86_400_000).toLocaleDateString("en-CA");

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  phone: z.string().min(10, "Phone number is required (at least 10 digits)"),
  intentionType: z.enum(Object.keys(intentions) as [keyof typeof intentions], {
    message: "Please select an intention",
  }),
  location: z.enum(ALL_MASSES, {
    message: "Please choose a Mass",
  }),
  intentionNote: z.string().max(1000).optional(),
  bookDate: z
    .string()
    .min(1, "Please choose a date")
    .refine((v) => v > dayString(), { message: "Choose a date after today" }),
  namesToPrayFor: z.string().max(1000).optional(),
  additionalInfo: z.string().max(1000).optional(),
  amount: z.number({ message: "Enter an amount" }).min(500, "Minimum amount is ₦500"),
  consent: z.boolean().refine((v) => v, { message: "You must agree to be contacted" }),
  honeypot: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const field =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-200";

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-gold-500/50 bg-white p-5 shadow-sm md:p-7">
      <legend className="sr-only">{title}</legend>
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-gold-400">
          {number}
        </span>
        <h2 className="text-xl font-bold text-blue-900">{title}</h2>
      </div>
      <div className="space-y-4 text-sm font-medium text-gray-700">{children}</div>
    </fieldset>
  );
}

const FieldError = ({ text }: { text?: string }) =>
  text ? <span className="mt-1 block text-xs text-red-600">{text}</span> : null;

export default function MassBookingForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [minDate, setMinDate] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { amount: 500 } });

  const [date, mass, intention, amount] = watch(["bookDate", "location", "intentionType", "amount"]);
  const day = date ? new Date(`${date}T00:00:00Z`).getUTCDay() : null;
  const options = day === null ? [] : massesForDay(day);

  const [dateText, setDateText] = useState("");
  const pickerRef = useRef<HTMLInputElement>(null);

  function onDateText(raw: string) {
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    let text = digits;
    if (digits.length > 4) text = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    else if (digits.length > 2) text = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    setDateText(text);
    let iso = "";
    if (digits.length === 8) {
      const d = Number(digits.slice(0, 2));
      const m = Number(digits.slice(2, 4));
      const y = Number(digits.slice(4));
      const t = new Date(Date.UTC(y, m - 1, d));
      if (t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d) {
        iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      }
    }
    setValue("bookDate", iso, { shouldValidate: digits.length === 8 });
  }

  useEffect(() => setMinDate(dayString(1)), []);

  useEffect(() => {
    if (day === null) return;
    const list = massesForDay(day);
    setValue("location", (list.length === 1 ? list[0] : "") as FormData["location"]);
  }, [day, setValue]);

  async function onSubmit(data: FormData) {
    setLoading(true);
    setServerError("");
    try {
      const result = await sendMassBooking({ ...data, massTime: data.location.split(": ")[1] });
      if (result.success && result.bookingId) {
        router.push(`/checkout?bookingId=${result.bookingId}`);
        return;
      }
      setServerError(result.error ?? "Something went wrong. Please try again.");
    } catch {
      setServerError("Something went wrong. Please try again later.");
    }
    setLoading(false);
  }

  const summary = [
    ["Intention", intention ? intentions[intention] : "—"],
    ["Date", date ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }) : "—"],
    ["Mass", mass || "—"],
    ["Offering", amount ? `₦${amount.toLocaleString()}` : "—"],
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid items-start gap-6 lg:grid-cols-3">
      <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="space-y-6 lg:col-span-2">
        <Step number={1} title="Your intention">
          <label className="block">
            Mass intention *
            <select {...register("intentionType")} className={field}>
              <option value="">Select intention…</option>
              {Object.entries(intentions).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <FieldError text={errors.intentionType?.message} />
          </label>
          <label className="block">
            Names to pray for (optional)
            <textarea rows={2} {...register("namesToPrayFor")} className={field} />
          </label>
          <label className="block">
            Intention details (optional)
            <textarea rows={2} {...register("intentionNote")} className={field} />
          </label>
        </Step>

        <Step number={2} title="Date and Mass">
          <label className="block">
            Date *
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                placeholder="dd/mm/yyyy"
                maxLength={10}
                value={dateText}
                onChange={(e) => onDateText(e.target.value)}
                className={field}
              />
              <button
                type="button"
                onClick={() => pickerRef.current?.showPicker?.()}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-900"
                aria-label="Open calendar"
              >
                <CalendarDays className="h-5 w-5" />
              </button>
              <input
                ref={pickerRef}
                type="date"
                min={minDate}
                tabIndex={-1}
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-full h-0 w-0 opacity-0"
                onChange={(e) => {
                  const [y, m, d] = e.target.value.split("-");
                  if (y) onDateText(`${d}/${m}/${y}`);
                }}
              />
            </div>
            <FieldError text={errors.bookDate?.message} />
          </label>
          <div>
            <p>Mass *</p>
            {options.length === 0 ? (
              <p className="mt-1 font-normal text-gray-500">Choose a date to see the Mass times.</p>
            ) : (
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {options.map((option) => {
                  const [place, time] = option.split(": ");
                  return (
                    <label
                      key={option}
                      className={`cursor-pointer rounded-xl border-2 p-3 text-center ${
                        mass === option ? "border-blue-900 bg-blue-50" : "border-gray-200"
                      }`}
                    >
                      <input type="radio" value={option} {...register("location")} className="sr-only" />
                      <span className="block text-lg font-bold text-blue-900">{time}</span>
                      <span className="block text-xs text-gray-600">{place}</span>
                    </label>
                  );
                })}
              </div>
            )}
            <FieldError text={errors.location?.message} />
          </div>
        </Step>

        <Step number={3} title="Your details">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              Full name *
              <input {...register("name")} className={field} autoComplete="name" />
              <FieldError text={errors.name?.message} />
            </label>
            <label className="block">
              Phone *
              <input type="tel" {...register("phone")} className={field} placeholder="080…" autoComplete="tel" />
              <FieldError text={errors.phone?.message} />
            </label>
          </div>
          <label className="block">
            Email (optional, for your confirmation)
            <input type="email" {...register("email")} className={field} autoComplete="email" />
            <FieldError text={errors.email?.message} />
          </label>
          <label className="block">
            Additional information (optional)
            <textarea rows={2} {...register("additionalInfo")} className={field} />
          </label>
        </Step>
      </div>

      {/* Summary */}
      <aside className="rounded-2xl bg-blue-900 p-2 shadow-xl lg:sticky lg:top-28">
        <div className="rounded-xl border border-gold-500 p-5 text-white">
          <h2 className="text-center text-xl font-bold">Your booking</h2>
          <dl className="mt-4 divide-y divide-white/15 text-sm">
            {summary.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3 py-2.5">
                <dt className="text-white/70">{label}</dt>
                <dd className="text-right font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <label className="mt-4 block text-sm">
            Offering (₦), minimum 500
            <input type="number" min={500} step={100} {...register("amount", { valueAsNumber: true })}
              className={`${field} text-gray-900`} />
          </label>
          {errors.amount && <p className="mt-1 text-xs text-red-200">{errors.amount.message}</p>}

          <label className="mt-4 flex items-start gap-3 text-sm text-white/85">
            <input type="checkbox" {...register("consent")} className="mt-1 h-4 w-4 shrink-0" />
            I consent to the parish office contacting me about this booking. *
          </label>
          {errors.consent && <p className="mt-1 text-xs text-red-200">{errors.consent.message}</p>}

          {(serverError || Object.keys(errors).length > 0) && (
            <p role="alert" className="mt-4 flex gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
              <AlertCircle className="h-5 w-5 shrink-0" />
              {serverError || "Please complete the fields marked in the form."}
            </p>
          )}

          <button type="submit" disabled={loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 font-bold text-blue-900 hover:bg-blue-50 disabled:opacity-70">
            {loading && <Loader2 className="h-5 w-5 animate-spin" />}
            {loading ? "Submitting…" : "Continue to payment"}
          </button>
        </div>
      </aside>
    </form>
  );
}