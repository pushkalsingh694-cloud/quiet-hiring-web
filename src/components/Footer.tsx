import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-neutral-300 border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block rounded-xl bg-white px-4 py-2">
              <img
                src="/images/logo.jpg"
                alt="Quiet Hiring Logo"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-neutral-400">
              Quiet Hiring is an independent job assistance platform helping
              candidates discover career opportunities and connect with hiring
              organisations. Our candidate job assistance is{" "}
              <span className="font-semibold text-white">100% free</span> — we
              never charge any placement fee.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/companies", label: "Companies Showcase" },
                { href: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-[#D91414]"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="https://whatsapp.com/channel/0029VbC7L8GEwEjqdPReht1B"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-neutral-300 transition-colors hover:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  WhatsApp Channel
                </a>
              </li>
              <li>
                <a
                  href="mailto:quiethiring@gmail.com"
                  className="inline-flex items-center gap-2.5 text-neutral-300 transition-colors hover:text-[#D91414]"
                >
                  <Mail className="h-4 w-4 text-[#D91414]" />
                  quiethiring@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-8 text-center text-xs text-neutral-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Quiet Hiring. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-neutral-300">
            <Link href="/terms-and-conditions" className="hover:text-white hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-white hover:underline">
              Privacy Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
