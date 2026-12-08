"use server";

import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { revalidatePath } from "next/cache";

// Stops visitors' text being treated as HTML in the email
const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function notifyDonation(data: {
  name: string;
  email?: string;
  amount: number;
  purpose?: string;
  message?: string;
  honeypot?: string;
}): Promise<{ success: boolean; error?: string }> {
  // Honeypot check
  if (data.honeypot) {
    return { success: false, error: "Spam detected" };
  }

  // Rate limiting
  const ip = await getClientIp();
  const { success } = await checkRateLimit(ip, {
    endpoint: "donation",
    limit: 10,
    windowSeconds: 60 * 60,
  });
  if (!success) {
    return { success: false, error: "Too many submissions. Please try again later." };
  }

  const name = String(data.name ?? "").trim().slice(0, 100);
  const email = String(data.email ?? "").trim().slice(0, 150);
  const purpose = String(data.purpose ?? "").slice(0, 60);
  const message = String(data.message ?? "").trim().slice(0, 500);
  const amount = Number(data.amount);

  if (!name || !Number.isFinite(amount) || amount < 100) {
    return { success: false, error: "Please enter your name and an amount of at least ₦100." };
  }

  await prisma.donation.create({
    data: {
      name,
      email: email || null,
      amount,
      purpose: purpose || null,
      message: message || null,
    },
  });

  // The donation is already saved, so an email problem should not show an error
  try {
    await sendEmail({
      subject: `New Donation Notification – ${name}`,
      html: `
        <h2 style="color:#1e3a8a;">Donation Notification</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email || "Not provided")}</p>
        <p><strong>Amount:</strong> ₦${amount.toLocaleString()}</p>
        <p><strong>Purpose:</strong> ${escapeHtml(purpose || "Not specified")}</p>
        <p><strong>Message:</strong> ${escapeHtml(message || "None")}</p>
      `,
    });
  } catch (error) {
    console.error("Donation email failed:", error);
  }

  revalidatePath("/admin/donations");
  return { success: true };
}