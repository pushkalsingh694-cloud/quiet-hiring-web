import ContactForm from "@/components/ContactForm";
import CareerScene from "@/components/CareerScene";
import CareerGuide from "@/components/CareerGuide";
import { MessageCircle, Phone, Mail, MapPin, Clock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Contact Us | Quit Hiring",
  description:
    "Reach out to Quiet Hiring via WhatsApp, phone, or email for free candidate job assistance.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#141414] pt-12 pb-16 text-white sm:pt-16 sm:pb-20">
        <div className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-[#D91414]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-center lg:text-left">
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#ff4d4d]">
              Get in Touch
            </div>
            <h1 className="animate-fade-in-up mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Contact <span className="text-[#ff6767]">Quiet Hiring</span>
            </h1>
            <p className="animate-fade-in-up mt-5 text-base text-neutral-300 sm:text-lg">
              Have questions or want to share your CV? Connect with our team
              directly. Remember — our candidate job assistance is{" "}
              <strong className="text-white">100% free</strong>.
            </p>
          </div>
          <CareerScene scene="contact" />
        </div>
      </section>

      <section aria-labelledby="enquiry-heading" className="bg-[#faf8f6] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:px-8">
          <div>
            <h2 id="enquiry-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              How can we help?
            </h2>
            <p className="mt-4 leading-7 text-neutral-600">
              Fill in your details to prepare an email to quiethiring@gmail.com.
              You can attach your CV and press Send in your email app.
            </p>
            <div className="mt-6 max-w-xs">
              <CareerScene scene="mail" />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-center gap-7 text-center md:flex-row md:text-left">
            <div className="w-full max-w-xs shrink-0">
              <CareerScene scene="chat" />
            </div>
            <div className="w-full">
              <h2 className="text-3xl font-extrabold tracking-tight">Choose a way to reach us</h2>
              <p className="mt-3 text-neutral-600">Use WhatsApp for a quick question, call to discuss your goals or email your CV and portfolio.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* WhatsApp */}
            <ScrollReveal delay={0}>
              <a
                href="https://wa.me/919918863106"
                target="_blank"
                rel="noopener noreferrer"
                className="group card-hover flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-8"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#D91414] transition-colors group-hover:bg-[#D91414] group-hover:text-white">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#141414]">
                    WhatsApp
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    Fastest way to share your CV and get job updates.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center text-sm font-bold text-[#D91414]">
                  Chat on WhatsApp →
                </span>
              </a>
            </ScrollReveal>

            {/* Phone */}
            <ScrollReveal delay={100}>
              <a
                href="tel:+919918863106"
                className="group card-hover flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-8"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#141414] text-white transition-colors group-hover:bg-[#D91414]">
                    <Phone className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#141414]">
                    Phone Call
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    Speak directly with our support team during business hours.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center text-sm font-bold text-[#141414] group-hover:text-[#D91414]">
                  +91 99188 63106 →
                </span>
              </a>
            </ScrollReveal>

            {/* Email */}
            <ScrollReveal delay={200}>
              <a
                href="mailto:quiethiring@gmail.com"
                className="group card-hover flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-8"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#D91414] transition-colors group-hover:bg-[#D91414] group-hover:text-white">
                    <Mail className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#141414]">
                    Email Us
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    Send your resume and preferred job roles anytime.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center text-sm font-bold text-[#D91414]">
                  quiethiring@gmail.com →
                </span>
              </a>
            </ScrollReveal>
          </div>

          {/* Additional Info */}
          <ScrollReveal delay={150}>
            <div className="mt-12 grid grid-cols-1 gap-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 sm:grid-cols-2">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-[#D91414] mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#141414]">Service Coverage</h3>
                  <p className="mt-1 text-sm text-neutral-600">
                    Assisting candidates across major cities & remote
                    opportunities in India.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 shrink-0 text-[#D91414] mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#141414]">Support Hours</h3>
                  <p className="mt-1 text-sm text-neutral-600">
                    Monday – Saturday, 10:00 AM to 7:00 PM IST.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
      <CareerGuide page="contact" />
    </div>
  );
}
