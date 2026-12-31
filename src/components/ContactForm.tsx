"use client";

import { useState, type FormEvent } from "react";
import { Copy, Send } from "lucide-react";

const field = "mt-2 block w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base font-normal focus:outline-2 focus:outline-red-600";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    if (!value("message")) {
      setStatus("Please write a message.");
      form.querySelector("textarea")?.focus();
      return;
    }
    const body = [
      value("topic"), "", value("message"), "",
      value("name"), value("email"), value("phone"),
    ].join("\n").trim();

    if ((event.nativeEvent as SubmitEvent).submitter?.id === "copy-enquiry") {
      try {
        await navigator.clipboard.writeText(body);
        setStatus("Copied. Paste your enquiry into an email to quiethiring@gmail.com.");
      } catch {
        setStatus("Copy unavailable. Select your message and copy it manually.");
      }
      return;
    }

    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://quiet-hiring-backend.onrender.com"}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          phone: value("phone") || value("email"),
          role: `${value("topic")} — ${value("message")}`,
        }),
      });
      setStatus("Thank you! Aapki enquiry submit ho gayi hai aur Admin Panel par pahunch gayi hai.");
      form.reset();
    } catch {
      setStatus("Send the draft in your email app. If it did not open, copy your enquiry and email quiethiring@gmail.com.");
      window.location.href = `mailto:quiethiring@gmail.com?subject=${encodeURIComponent(value("topic"))}&body=${encodeURIComponent(body)}`;
    }
  }

  return (
    <form onSubmit={submit} onChange={() => setStatus("")} className="grid gap-5 rounded-3xl border border-neutral-200 bg-white p-5 text-sm font-semibold shadow-lg shadow-black/5 sm:grid-cols-2 sm:p-8">
      <label>
        Full name
        <input className={field} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} />
      </label>
      <label>
        Email address
        <input className={field} type="email" name="email" autoComplete="email" required maxLength={150} />
      </label>
      <label>
        Phone (optional)
        <input className={field} name="phone" type="tel" autoComplete="tel" maxLength={20} />
      </label>
      <label>
        Enquiry topic
        <select className={field} name="topic">
          <option>Job opportunities</option>
          <option>CV review</option>
          <option>Interview support</option>
          <option>Application update</option>
          <option>General question</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        Message
        <textarea className={field} name="message" rows={5} required maxLength={800} placeholder="Tell us about your preferred role, location and how we can help." />
      </label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[#D91414] px-6 py-3 text-white hover:bg-red-800">
          <Send size={18} /> Submit Enquiry
        </button>
        <button type="submit" id="copy-enquiry" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 hover:bg-neutral-50">
          <Copy size={17} /> Copy enquiry
        </button>
      </div>
      <p role="status" className="break-words font-normal text-neutral-700 empty:hidden sm:col-span-2">{status}</p>
    </form>
  );
}
