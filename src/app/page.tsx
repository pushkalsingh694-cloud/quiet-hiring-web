import { pageMetadata } from "@/seo";
import CareerGuide from "@/components/CareerGuide";
import CareerScene from "@/components/CareerScene";
import Link from "next/link";
import {
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Palette,
  Megaphone,
  Calculator,
  Headphones,
  Cpu,
  Users,
  Briefcase,
  UserCheck,
  Star,
  HelpCircle,
  Award,
  Clock,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CompanyCard from "@/components/CompanyCard";
import { COMPANIES } from "@/data/companies";

const CATEGORIES = [
  { name: "Development & IT", count: "MNCs & Startups", icon: Code2 },
  { name: "Design & Creative", count: "UI/UX & Brand", icon: Palette },
  { name: "Sales & Marketing", count: "Growth & B2B", icon: Megaphone },
  { name: "Accounting & Finance", count: "FinTech & Audit", icon: Calculator },
  { name: "Admin & Support", count: "Operations", icon: Headphones },
  { name: "Engineering", count: "Core & Tech", icon: Cpu },
  { name: "Human Resources", count: "Talent & People", icon: Users },
  { name: "Customer Success", count: "Client Relations", icon: Briefcase },
];

const SERVICES = [
  {
    title: "Direct Recruiter Connection",
    description:
      "We connect your profile with relevant hiring organisations across our network — completely free.",
  },
  {
    title: "Profile & CV Guidance",
    description:
      "Email your resume and get simple, practical feedback before applying.",
  },
  {
    title: "Interview & Next-Step Support",
    description:
      "Stay informed about interview schedules and hiring updates without any placement fee.",
  },
];

const THREE_STEPS = [
  {
    step: "Step 1",
    title: "Contact Quiet Hiring",
    description: "Reach out by email and share your CV.",
    scene: "chat",
  },
  {
    step: "Step 2",
    title: "Profile Review",
    description: "Our team matches your skills with suitable current openings.",
    scene: "review",
  },
  {
    step: "Step 3",
    title: "Connect & Get Hired",
    description: "Receive relevant opportunities and attend interviews — ₹0 fee.",
    scene: "meeting",
  },
] as const;

const faqs = [
  {
    q: "Do I have to pay any placement or registration fee?",
    a: "No. Quiet Hiring's candidate job assistance is 100% free. We never charge candidates any fee.",
  },
  {
    q: "How do I share my CV with Quiet Hiring?",
    a: "Email your updated resume to quiethiring@gmail.com.",
  },
  {
    q: "Which types of companies do you feature?",
    a: "We share opportunities across MNCs, mid-sized companies, and growing startups depending on current openings.",
  },
  {
    q: "Do I need to create an account on the website?",
    a: "No account or login is required. You can connect directly with our team by email.",
  },
];

export const metadata = pageMetadata(
  "/",
  "Free Job Assistance in India",
  "Quiet Hiring helps job seekers in India find relevant openings, review their CV and prepare for interviews without registration or placement fees.",
);

export default function HomePage() {
  const featuredCompanies = COMPANIES.slice(0, 6);

  return (
    <div className="overflow-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative bg-gradient-to-b from-neutral-50 via-white to-white pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-red-50/70 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-neutral-100/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#D91414]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#D91414]" />
                100% Free Candidate Job Assistance
              </div>

              <h1 className="animate-fade-in-up mt-6 text-4xl font-extrabold tracking-tight text-[#141414] sm:text-5xl lg:text-6xl">
                Free job assistance{" "}
                <span className="text-[#D91414]">in India</span>
              </h1>

              <p className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg lg:mx-0">
                Send your CV and tell us what kind of work you want. Quiet Hiring
                will review your profile, suggest relevant openings and help you
                prepare for the interview. You pay nothing.
              </p>

              <div className="animate-fade-in-up mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <a
                  href="mailto:quiethiring@gmail.com"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D91414] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b30f0f] hover:shadow-xl sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" />
                  Contact us
                </a>
                <Link
                  href="/companies"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#141414] bg-white px-7 py-3.5 text-sm font-bold text-[#141414] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#141414] hover:text-white sm:w-auto"
                >
                  Explore Companies
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold text-neutral-600 sm:text-sm lg:justify-start">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#D91414]" />
                  Zero Placement Fee
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#D91414]" />
                  MNCs, Mid-sized & Startups
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#D91414]" />
                  Email Support
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CareerScene scene="interview" />
            </div>
          </div>
        </div>
      </section>

      {/* 1.5. HIGHLIGHT STRIP */}
      <div className="bg-[#141414] py-3.5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-xs font-bold uppercase tracking-wider sm:text-sm">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#D91414]" />
            Zero Placement Fee
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#D91414]" />
            15+ Featured Organisations
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#D91414]" />
            Direct WhatsApp Support
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#D91414]" />
            100% Free Candidate Assistance
          </span>
        </div>
      </div>

      {/* 2. BROWSE BY CATEGORY (4x2 Clean Grid) */}
      <section className="border-t border-neutral-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto mb-7 max-w-xs">
              <CareerScene scene="roles" />
            </div>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                Browse Opportunities by Category
              </h2>
              <p className="mt-3 text-sm text-neutral-500 sm:text-base">
                Looking for work? Explore roles across industries —{" "}
                <Link href="/contact" className="font-semibold text-[#D91414] hover:underline">
                  Contact us free
                </Link>
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <ScrollReveal key={cat.name} delay={idx * 50}>
                  <Link
                    href="/companies"
                    className="group card-hover flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white p-7 text-center"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#D91414] transition-colors duration-300 group-hover:bg-[#D91414] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#141414] group-hover:text-[#D91414]">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-neutral-500">
                      {cat.count}
                    </p>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICE TO SUPPORT YOUR CAREER */}
      <section className="bg-[#F8F8F9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Visual Card */}
            <div className="lg:col-span-6">
              <ScrollReveal direction="left">
                <div className="mb-4">
                  <CareerScene scene="guidance" />
                </div>
                <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl bg-[#141414] p-6 text-white shadow-xl">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#D91414]/25 blur-3xl" />
                  <span className="inline-block rounded-full bg-[#D91414] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    Why Quiet Hiring
                  </span>
                  <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                    Independent Job Assistance You Can Trust
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    We share job-related information and support candidates
                    through the opportunity discovery process. Our candidate job
                    assistance service is 100% free.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-neutral-800 pt-6">
                    <div>
                      <p className="text-3xl font-extrabold text-[#D91414]">₹0</p>
                      <p className="mt-1 text-xs text-neutral-400">
                        Placement Fee
                      </p>
                    </div>
                    <div>
                      <p className="text-3xl font-extrabold text-white">15+</p>
                      <p className="mt-1 text-xs text-neutral-400">
                        Featured Organisations
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Stacked Service Cards */}
            <div className="lg:col-span-6">
              <ScrollReveal direction="right">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                  Our Service To Help Your{" "}
                  <span className="text-[#D91414]">Career Grow</span>
                </h2>
                <p className="mt-3 text-sm text-neutral-600 sm:text-base">
                  Simple, transparent, and candidate-first support at every step.
                </p>

                <div className="mt-8 space-y-4">
                  {SERVICES.map((service) => (
                    <div
                      key={service.title}
                      className="card-hover rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6"
                    >
                      <h3 className="text-base font-bold text-[#141414]">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-neutral-600">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPLORE FEATURED ORGANISATIONS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center">
              <div className="w-full max-w-sm self-center lg:w-72 lg:shrink-0">
                <CareerScene scene="explore" />
              </div>
              <div className="max-w-2xl grow">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                  Explore Featured Organisations
                </h2>
                <p className="mt-2 text-sm text-neutral-600 sm:text-base">
                  Check out organisations across MNCs, mid-sized firms, and
                  startups in our network.
                </p>
              </div>
              <Link
                href="/companies"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D91414] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#b30f0f]"
              >
                View All Companies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCompanies.map((company, idx) => (
              <ScrollReveal key={company.id} delay={idx * 60}>
                <CompanyCard company={company} />
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-neutral-500">
            Note: Displayed organisations represent examples of companies whose
            vacancies may be shared. Listing does not imply official partnership
            or endorsement unless explicitly stated.
          </p>
        </div>
      </section>

      {/* 5. FIND YOUR NEXT JOB IN 3 EASY STEPS */}
      <section className="border-t border-neutral-100 bg-[#F8F8F9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                Find your next job in{" "}
                <span className="text-[#D91414]">3 easy steps</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {THREE_STEPS.map((item, idx) => {
              return (
                <ScrollReveal key={item.step} delay={idx * 100}>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-full max-w-sm">
                      <CareerScene scene={item.scene} />
                    </div>
                    <span className="mt-4 text-xs font-bold uppercase tracking-widest text-[#D91414]">
                      {item.step}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[#141414]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-[2rem] bg-[#fff0e5] p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div className="flex flex-col items-start">
            <CareerScene scene="practice" />
            <p className="mt-6 text-xs font-bold tracking-widest text-red-700 uppercase">Interview practice</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              What did you build?
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-neutral-700">
              Try answering out loud. Then open each question to see how a
              candidate explains their job search app. Use details from your own project.
            </p>
          </div>
          <div className="space-y-3">
            {[
              ["What problem did you spot?", "My classmates kept losing track of jobs they found across different sites. I built an app that keeps saved roles and deadlines together."],
              ["Which part did you work on?", "I built the search filters. I also made the app remember the last search so people could pick up where they left off."],
              ["What changed after testing?", "Two classmates missed a deadline during testing. I moved the closing date next to each job title and added a filter for roles closing this week."],
            ].map(([question, answer]) => (
              <details key={question} className="group rounded-2xl bg-white shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 font-bold">
                  {question}
                  <span aria-hidden="true" className="text-2xl text-red-600 group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-neutral-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CareerGuide page="home" />

      {/* 6. IMPACT & TRUST METRICS */}
      <section className="bg-[#141414] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-center justify-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="w-full max-w-60">
              <CareerScene scene="cost" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold">What does it cost?</h2>
              <p className="mt-2 text-neutral-300">You can share a CV, ask questions and get placement support for free.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              { value: "₹0", label: "Candidate Placement Fee", icon: Award },
              { value: "15+", label: "Featured Organisations", icon: Briefcase },
              { value: "100%", label: "Free Job Assistance", icon: UserCheck },
              { value: "Fast", label: "Email Support", icon: Clock },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <ScrollReveal key={stat.label} delay={idx * 80} direction="zoom">
                  <div className="group rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D91414]">
                    <Icon className="mx-auto h-6 w-6 text-[#D91414] transition-transform duration-300 group-hover:scale-110" />
                    <p className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-neutral-400 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CANDIDATE STORIES */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto mb-7 max-w-xs">
              <CareerScene scene="stories" />
            </div>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D91414]">
                Candidate Experiences
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                Trusted by Job Seekers
              </h2>
              <p className="mt-3 text-sm text-neutral-600 sm:text-base">
                Hear from candidates who connected with opportunities through our
                free assistance.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                name: "Rahul Sharma",
                role: "Software Support Engineer",
                quote:
                  "I shared my CV on WhatsApp and got clear guidance on relevant openings. Best part — they never asked for any fee.",
              },
              {
                name: "Priya Verma",
                role: "HR & Operations Executive",
                quote:
                  "Very simple and transparent process. No complicated portals, just direct communication and genuine job updates.",
              },
              {
                name: "Aman Gupta",
                role: "Account & Finance Associate",
                quote:
                  "Quiet Hiring helped me discover openings at mid-sized companies I wouldn't have found on my own.",
              },
            ].map((item, idx) => (
              <ScrollReveal key={item.name} delay={idx * 100}>
                <div className="card-hover flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-7">
                  <div>
                    <div className="flex gap-1 text-[#D91414]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-neutral-100 pt-4">
                    <p className="text-sm font-bold text-[#141414]">
                      {item.name}
                    </p>
                    <p className="text-xs text-neutral-500">{item.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="border-t border-neutral-100 bg-[#F8F8F9] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto mb-7 max-w-xs">
              <CareerScene scene="questions" />
            </div>
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D91414]">
                Got Questions?
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {faqs.map((faq, idx) => (
              <ScrollReveal key={faq.q} delay={idx * 80}>
                <div className="card-hover h-full rounded-2xl border border-neutral-200 bg-white p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D91414]" />
                    <div>
                      <h3 className="text-base font-bold text-[#141414]">
                        {faq.q}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CANDIDATE CALL-TO-ACTION BANNER */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="zoom">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#141414] via-[#1f1f1f] to-[#D91414] px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
              <div className="mx-auto mb-7 max-w-xs">
                <CareerScene scene="mail" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Looking for Your Next Opportunity?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-200 sm:text-base">
                Connect with Quiet Hiring and share your profile. Our team can
                guide you towards relevant opportunities — with{" "}
                <strong className="text-white">zero placement fee</strong>.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="mailto:quiethiring@gmail.com"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#141414] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-100 sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5 text-[#D91414]" />
                  Email us
                </a>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-white/10 sm:w-auto"
                >
                  View Contact Details
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
