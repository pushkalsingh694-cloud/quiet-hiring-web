"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "Do I have to pay any placement or registration fee?",
    a: "No. Quiet Hiring's candidate job assistance is 100% free. We never charge candidates any fee.",
  },
  {
    q: "How do I share my CV with Quiet Hiring?",
    a: "Simply join our WhatsApp Channel or email us at quiethiring@gmail.com with your updated resume.",
  },
  {
    q: "Which types of companies do you feature?",
    a: "We share opportunities across MNCs, mid-sized companies, and growing startups depending on current openings.",
  },
  {
    q: "Do I need to create an account on the website?",
    a: "No account or login is required. You can connect directly with our team via WhatsApp or email.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-12 space-y-4">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.q}
            className={`rounded-2xl border bg-white transition-all duration-300 ${
              isOpen
                ? "border-[#D91414]/40 shadow-md"
                : "border-neutral-200 hover:border-neutral-300"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 p-6 text-left"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="h-5 w-5 shrink-0 text-[#D91414]" />
                <span className="text-base font-bold text-[#141414]">
                  {faq.q}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-[#D91414]" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 pl-14 text-sm leading-relaxed text-neutral-600">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
