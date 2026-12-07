"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export const field =
  "mt-2 w-full rounded-2xl border border-cocoa/15 bg-white px-4 py-3.5 outline-none transition focus:border-cocoa focus:ring-4 focus:ring-gilt/20";

export function ContactForm() {
  const [topic, setTopic] = useState("Order");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [`Hello Kandyan, I have an enquiry (${topic}).`, `Name: ${f.get("name")}`];
    if (f.get("business")) lines.push(`Business: ${f.get("business")}`);
    if (f.get("city")) lines.push(`City: ${f.get("city")}`);
    lines.push("", String(f.get("message") || ""));
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-5">
      <fieldset>
        <legend className="text-sm font-bold">Topic</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Order", "Wholesale", "Distribution", "Other"].map((t) => (
            <label key={t} className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${topic === t ? "border-cocoa bg-cocoa text-milk" : "border-cocoa/20 hover:border-cocoa/50"}`}>
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-bold">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-bold">
          Business (optional)
          <input name="business" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="text-sm font-bold">
        City / town
        <input name="city" autoComplete="address-level2" className={field} />
      </label>
      <label className="text-sm font-bold">
        Message
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button type="submit" className="btn btn-wa w-full sm:w-auto sm:justify-self-start">
        <WhatsAppIcon className="size-5" /> Send on WhatsApp
      </button>
    </form>
  );
}
