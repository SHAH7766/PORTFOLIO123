import { NextResponse } from "next/server";

const SHEET_URL =
  process.env.GOOGLE_SHEET_WEB_APP_URL ||
  "https://script.google.com/macros/s/AKfycby1q8Ldmg5VKnJOLhpxnSmTalzki2-OTRMmDYi5oUK15QzkQf3JD2LEZGTXYvebw24/exec";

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
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return fail("Your message was not sent. Please try again or use WhatsApp.", 502);
  }

  return NextResponse.json({ success: true });
}
