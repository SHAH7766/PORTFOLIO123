import { NextResponse } from "next/server";

// The web address of scripts/contact-sheet.gs once it is deployed. Set it in Vercel.
const SHEET_URL = process.env.GOOGLE_SHEET_WEB_APP_URL;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail("The form could not be read. Please try again.", 400);
  }

  const text = (key: string, max: number) => (typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "");

  // Hidden field that only bots fill in.
  if (text("website", 100)) return NextResponse.json({ success: true });

  const name = text("name", 100);
  const email = text("email", 200);
  const message = text("message", 4000);
  if (!name || !email || !message) return fail("Please add your name, email and a short message.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please check your email address.", 400);

  try {
    if (!SHEET_URL) throw new Error("GOOGLE_SHEET_WEB_APP_URL is not set");
    const res = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        company: text("company", 150) || "Not specified",
        service: text("service", 100) || "Custom website development",
        budget: text("budget", 100) || "Not specified",
        message,
        receivedAt: new Date().toLocaleString("en-US", { timeZone: "UTC" }),
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`Sheet responded with ${res.status}`);
    // Google answers 200 even when the script fails, so wait for the script's own "ok".
    const saved = await res.json().catch(() => null);
    if (saved?.ok !== true) throw new Error("The sheet script did not confirm the message was saved");
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return fail("Your message was not sent. Please try again or use WhatsApp.", 502);
  }

  return NextResponse.json({ success: true });
}
