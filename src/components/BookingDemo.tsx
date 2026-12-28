"use client";

import { useState } from "react";
import type { Niche } from "@/lib/niches";

function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="text-lg font-medium">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
            className={`min-h-11 rounded-full border px-5 py-2 transition-colors ${value === o ? "border-lime bg-lime text-bg" : "border-[#4a5650] hover:border-lime"}`}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** A working example of the booking step. Nothing is sent. */
export default function BookingDemo({ demo }: { demo: Niche["demo"] }) {
  const [service, setService] = useState(demo.options[0]);
  const [day, setDay] = useState(demo.days[1]);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <h2 className="h2">{demo.heading}</h2>
        <p className="mt-5 max-w-md text-lg text-muted">{demo.text}</p>
        <div className="mt-8 grid gap-7">
          <Choice label={demo.pick} options={demo.options} value={service} onChange={setService} />
          <Choice label="Day" options={demo.days} value={day} onChange={setDay} />
        </div>
      </div>
      <div className="chat-scene">
        <div className="chat">
          <p className="chat-top">{demo.business}</p>
          <div className="chat-body" aria-live="polite">
            <p key={service + day} className="bubble bubble-out">
              Hello, I would like to book: {service}, {day.toLowerCase()}. What time is free?
            </p>
            <p key={`${service}${day}r`} className="bubble bubble-in">Hello! Yes, we have a place. Is 4 pm good for you?</p>
          </div>
        </div>
      </div>
    </div>
  );
}
