"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import crypto from "crypto";
import { sendEmail } from "@/lib/email";
import { massesForDay } from "@/lib/masses";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

// ── Admin guard ──
async function requireAdmin() {
  const session = await auth();
  if (!session || session.user?.role !== "admin") {
    redirect("/admin/login");
  }
}

// Generate a unique booking reference
function generateReference(): string {
  return `MB-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

// Stops visitors' text being treated as HTML in emails
const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");


// ── Public: submit a mass booking ──
export async function sendMassBooking(data: {
  name: string;
  email?: string;
  phone: string;
  intentionType: string;
  location: string;
  intentionNote?: string;
  bookDate: string;
  massTime?: string;
  amount: number;
  namesToPrayFor?: string;
  additionalInfo?: string;
  consent: boolean;
  honeypot?: string;
}): Promise<{ success: boolean; error?: string; bookingId?: string; reference?: string }> {
  // Honeypot check
  if (data.honeypot && data.honeypot.length > 0) {
    console.log("Spam detected (honeypot filled)");
    return { success: false, error: "Spam detected" };
  }

  // Rate limiting
  const ip = await getClientIp();
  const { success } = await checkRateLimit(ip, {
    endpoint: "mass-booking",
    limit: 10,
    windowSeconds: 60 * 60, // 1 hour
  });
  if (!success) {
    return { success: false, error: "Too many submissions. Please try again later." };
  }

  if (
    !data.name ||
    !data.phone ||
    !data.intentionType ||
    !data.location ||
    !data.bookDate ||
    !data.amount ||
    !data.consent
  ) {
    return { success: false, error: "Missing required fields" };
  }

  const date = new Date(data.bookDate);
    if (
    Number.isNaN(date.getTime()) ||
    date.getTime() < Date.now() - 86_400_000 ||
    !(massesForDay(date.getUTCDay()) as string[]).includes(data.location) ||
    !Number.isFinite(data.amount) ||
    data.amount < 500
  ) {
    return { success: false, error: "Please check the date, Mass and amount." };
  }

  const reference = generateReference();

  const booking = await prisma.massBooking.create({
    data: {
      name: data.name,
      email: data.email || null,
      phone: data.phone,
      intentionType: data.intentionType,
      location: data.location,
      intentionNote: data.intentionNote || null,
      bookDate: new Date(data.bookDate),
      massTime: data.massTime || null,
      namesToPrayFor: data.namesToPrayFor || null,
      additionalInfo: data.additionalInfo || null,
      amount: data.amount,
      consent: data.consent,
      reference,
      paymentInitiated: false,
    },
  });

  revalidatePath("/admin/mass-bookings");
  revalidatePath("/");
  return { success: true, bookingId: booking.id, reference };
}

// ── Public: user confirms they have made the bank transfer ──
export async function markPaymentInitiated(bookingId: string) {
  const booking = await prisma.massBooking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found");
  if (booking.paymentInitiated) return { success: true }; // don't email the office twice

  await prisma.massBooking.update({
    where: { id: bookingId },
    data: { paymentInitiated: true },
  });

  // Send email to parish office
  await sendEmail({
    subject: `New Mass Booking – ${booking.name}`,
    html: `
      <h2 style="color:#1e3a8a;">New Mass Booking Request (Payment Confirmed)</h2>
      <p><strong>Name:</strong> ${escapeHtml(booking.name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(booking.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(booking.email || "Not provided")}</p>
      <p><strong>Intention:</strong> ${escapeHtml(booking.intentionType)}</p>
      <p><strong>Location:</strong> ${escapeHtml(booking.location)}</p>
      <p><strong>Date:</strong> ${booking.bookDate.toLocaleDateString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "UTC",
      })}</p>
      <p><strong>Mass Time:</strong> ${escapeHtml(booking.massTime || "Not specified")}</p>
      <p><strong>Amount:</strong> ₦${booking.amount.toLocaleString()}</p>
      <p><strong>Reference:</strong> ${escapeHtml(booking.reference)}</p>
      <p><strong>Names to Pray For:</strong> ${escapeHtml(booking.namesToPrayFor || "N/A")}</p>
      <p><strong>Intention Note:</strong> ${escapeHtml(booking.intentionNote || "N/A")}</p>
      <p><strong>Additional Info:</strong> ${escapeHtml(booking.additionalInfo || "N/A")}</p>
      <br/>
      <p><a href="${process.env.BASE_URL}/admin/mass-bookings" style="display:inline-block;padding:10px 20px;background:#1e3a8a;color:white;border-radius:8px;text-decoration:none;">Manage Bookings</a></p>
    `,
  });

  revalidatePath("/admin/mass-bookings");
  return { success: true };
}

// ── Admin: update booking status ──
export async function updateBookingStatus(
  id: string,
  status: "PENDING" | "CONFIRMED" | "CANCELLED"
) {
  await requireAdmin();

  const booking = await prisma.massBooking.findUnique({ where: { id } });
  if (!booking) throw new Error("Booking not found");

  await prisma.massBooking.update({
    where: { id },
    data: { status },
  });

  // If CONFIRMED, send email to the person who booked
  if (status === "CONFIRMED" && booking.email) {
    await sendEmail({
      to: booking.email,   // ← send to booker, not office
      subject: `Your Mass Booking is Confirmed – ${booking.reference}`,
      html: `
        <h2 style="color:#1e3a8a;">Mass Booking Confirmed</h2>
        <p>Dear ${escapeHtml(booking.name)},</p>
        <p>Your mass booking has been confirmed. Here are the details:</p>
        <p><strong>Intention:</strong> ${escapeHtml(booking.intentionType)}</p>
        <p><strong>Location:</strong> ${escapeHtml(booking.location)}</p>
        <p><strong>Date:</strong> ${booking.bookDate.toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC" })}</p>
        <p><strong>Mass Time:</strong> ${escapeHtml(booking.massTime || "Not specified")}</p>
        <p><strong>Amount:</strong> ₦${booking.amount.toLocaleString()}</p>
        <p><strong>Reference:</strong> ${escapeHtml(booking.reference)}</p>
        <p>Thank you and God bless you.</p>
        <p>St. Mary Catholic Church, Obe Quarter</p>
      `,
    });
  }

  revalidatePath("/admin/mass-bookings");
  return { success: true };
}

// ── Admin: delete a booking ──
export async function deleteMassBooking(id: string) {
  await requireAdmin();

  await prisma.massBooking.delete({ where: { id } });

  revalidatePath("/admin/mass-bookings");
  return { success: true };
}