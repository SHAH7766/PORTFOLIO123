"use client";

import { useRef, useState } from "react";
import { services, whatsappLink } from "@/lib/data";

const defaultGreeting = "Hi Shah, I would like to talk about a website.";

export default function ContactForm({ greeting = defaultGreeting, service = services[0].title }: { greeting?: string; service?: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      setState("sent");
    } catch (err) {
      setState("idle");
      setError((err instanceof Error && err.message) || "Your message was not sent. Please try again or use WhatsApp.");
    }
  };

  const viaWhatsApp = () => {
    if (!form.current) return;
    const d = new FormData(form.current);
    const text = [
      greeting,
      d.get("name") && `Name: ${d.get("name")}`,
      d.get("company") && `Business: ${d.get("company")}`,
      `Service: ${d.get("service")}`,
      d.get("message"),
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  if (state === "sent")
    return (
      <div role="status" className="rounded-2xl bg-surface p-8 md:p-10">
        <h3 className="text-3xl font-semibold tracking-tight">Message sent.</h3>
        <p className="mt-3 text-muted">Thank you. I will reply by email within 24 hours.</p>
        <button type="button" className="btn btn-line mt-6" onClick={() => setState("idle")}>Send another</button>
      </div>
    );

  return (
    <form ref={form} onSubmit={submit} className="grid gap-5 rounded-2xl bg-surface p-6 sm:grid-cols-2 md:p-10">
      <label className="grid content-start gap-2">Your name<input className="field" name="name" required maxLength={100} autoComplete="name" /></label>
      <label className="grid content-start gap-2">Email<input className="field" type="email" name="email" required maxLength={200} autoComplete="email" /></label>
      <label className="grid content-start gap-2">Business name (optional)<input className="field" name="company" maxLength={150} autoComplete="organization" /></label>
      <label className="grid content-start gap-2">Budget (optional)<input className="field" name="budget" maxLength={100} /></label>
      <label className="grid gap-2 sm:col-span-2">What do you need?
        <select className="field" name="service" defaultValue={service}>
          {services.map((s) => <option key={s.title}>{s.title}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label className="grid gap-2 sm:col-span-2">Tell me about your project<textarea className="field" name="message" required rows={5} maxLength={4000} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-px w-px" />
      <p role="alert" className="text-[#ffb4a8] empty:hidden sm:col-span-2">{error}</p>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="btn btn-lime" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
        <button type="button" className="btn btn-line" onClick={viaWhatsApp}>Send on WhatsApp</button>
      </div>
    </form>
  );
}
