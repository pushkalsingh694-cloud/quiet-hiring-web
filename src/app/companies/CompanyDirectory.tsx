"use client";

import CareerScene from "@/components/CareerScene";
import CareerGuide from "@/components/CareerGuide";
import { useState } from "react";
import { COMPANIES, CompanyCategory } from "@/data/companies";
import CompanyCard from "@/components/CompanyCard";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

const CATEGORIES: ("All" | CompanyCategory)[] = [
  "All",
  "MNC",
  "Mid-sized",
  "Other Organisations",
];

export default function CompanyDirectory() {
  const [activeCategory, setActiveCategory] = useState<"All" | CompanyCategory>("All");

  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const filtered = COMPANIES.filter((company) =>
    (activeCategory === "All" || company.category === activeCategory) &&
    [company.name, company.initials, company.industry].some((value) =>
      value.toLowerCase().includes(term)
    )
  );

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#141414] pt-12 pb-16 text-white sm:pt-16 sm:pb-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#D91414]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-center lg:text-left">
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#ff4d4d]">
              Company guide
            </div>
            <h1 className="animate-fade-in-up mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Explore companies{" "}
              <span className="text-[#ff6767]">by category</span>
            </h1>
            <p className="animate-fade-in-up mt-5 text-base text-neutral-300 sm:text-lg">
              We share job opportunities from organisations across different
              industries and company sizes. Availability and hiring requirements
              depend on each employer&apos;s current openings.
            </p>

            {/* Filter Pills */}
            <div className="animate-fade-in-up mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-[#D91414] text-white shadow-lg shadow-red-600/30"
                        : "border border-neutral-700 bg-neutral-900/80 text-neutral-200 hover:border-[#ff6767] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
          <CareerScene scene="companies" />
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-center gap-7 text-center md:flex-row md:text-left">
            <div className="w-full max-w-xs shrink-0">
              <CareerScene scene="explore" />
            </div>
            <div className="w-full">
              <h2 className="text-3xl font-extrabold tracking-tight">Company directory</h2>
              <p className="mt-3 text-neutral-600">Search by name or industry, then use the category filters to narrow the list.</p>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search by company name or industry"
                placeholder="Try Infosys or consulting"
                className="mt-4 w-full max-w-lg rounded-xl border border-neutral-300 bg-white px-4 py-3 focus:outline-red-600"
              />
              <p aria-live="polite" className="mt-2 text-sm text-neutral-600">
                {activeCategory} · {filtered.length} of {COMPANIES.length} companies
              </p>
            </div>
          </div>
          {filtered.length === 0 && (
            <div className="rounded-2xl bg-neutral-50 p-8 text-center">
              No companies match your search.{" "}
              <button
                onClick={() => { setQuery(""); setActiveCategory("All"); }}
                className="font-bold text-red-700 underline"
              >
                Clear filters
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((company, idx) => (
              <ScrollReveal key={company.id} delay={(idx % 4) * 70}>
                <CompanyCard company={company} />
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-neutral-500">
            Disclaimer: Displayed company names and logos are examples of
            organisations whose vacancies may be shared. Listing does not imply
            an official hiring partnership or endorsement unless explicitly
            stated.
          </p>

          {/* Bottom CTA */}
          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#D91414]"
            >
              <MessageCircle className="h-4 w-4" />
              Share Your Profile With Us
            </Link>
          </div>
        </div>
      </section>
      <CareerGuide page="companies" />
    </div>
  );
}
