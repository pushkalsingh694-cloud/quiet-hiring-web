import CareerScene from "@/components/CareerScene";
import CareerGuide from "@/components/CareerGuide";
import Link from "next/link";
import { ShieldCheck, Users, Target, MessageCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "About Us | Quit Hiring",
  description:
    "Learn about Quiet Hiring — an independent job assistance platform helping candidates discover opportunities with zero placement fee.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-[#141414] pt-12 pb-16 text-white sm:pt-16 sm:pb-20">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D91414]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-center lg:text-left">
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#ff4d4d]">
              About Quiet Hiring
            </div>
            <h1 className="animate-fade-in-up mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Helping Candidates Connect With{" "}
              <span className="text-[#ff6767]">Real Opportunities</span>
            </h1>
            <p className="animate-fade-in-up mt-6 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Quiet Hiring is an independent job assistance platform focused on
              helping candidates discover career opportunities and connect with
              relevant hiring organisations. We share job-related information and
              support candidates through the opportunity discovery process.
            </p>

            <div className="animate-fade-in-up mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold text-neutral-200">
              <span className="rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2">
                100% Free for Candidates
              </span>
              <span className="rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2">
                Independent Platform
              </span>
              <span className="rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2">
                Direct Human Support
              </span>
            </div>
          </div>
          <CareerScene scene="about" />
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-center gap-7 text-center md:flex-row md:text-left">
            <div className="w-full max-w-xs shrink-0">
              <CareerScene scene="values" />
            </div>
            <div className="w-full">
              <h2 className="text-3xl font-extrabold tracking-tight">How we work with you</h2>
              <p className="mt-3 text-neutral-600">Your goals shape the search. Here is what you can expect when you reach out.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <ScrollReveal delay={0}>
              <div className="card-hover h-full rounded-2xl border border-neutral-200 bg-white p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#D91414]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#141414]">
                  Zero Placement Fee
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Our candidate job assistance service is 100% free. We do not
                  charge candidates any registration, consultation, or placement
                  fee.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="card-hover h-full rounded-2xl border border-neutral-200 bg-white p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#141414] text-white">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#141414]">
                  Focused Discovery
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  We review your profile and share relevant openings across
                  MNCs, mid-sized companies, and growing startups based on your
                  skills.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="card-hover h-full rounded-2xl border border-neutral-200 bg-white p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#D91414]">
                  <Users className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#141414]">
                  Direct Human Support
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  No confusing portals or automated rejections. Reach out
                  directly to our team via WhatsApp, phone, or email.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* CTA */}
          <ScrollReveal delay={150}>
            <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#141414] p-8 text-white sm:flex-row sm:p-10">
              <div>
                <h3 className="text-2xl font-bold">
                  Ready to explore your next role?
                </h3>
                <p className="mt-1 text-sm text-neutral-300">
                  Share your CV with our team today — completely free.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/919918863106"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D91414] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#b30f0f]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Contact on WhatsApp
                </a>
                <Link
                  href="/companies"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-600 px-6 py-3 text-sm font-bold text-white transition-all hover:border-white hover:bg-white hover:text-[#141414]"
                >
                  View Companies
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
      <CareerGuide page="about" />
    </div>
  );
}
