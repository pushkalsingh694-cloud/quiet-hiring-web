"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/companies", label: "Companies" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [marquee, setMarquee] = useState({
    enabled: true,
    text: "100% Free Candidate Job Assistance • Zero Placement Fee • Join Our Official WhatsApp Channel for Daily Job Updates!",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    fetch("https://quiet-hiring-backend.onrender.com/api/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          setMarquee({
            enabled: data.marqueeEnabled ?? true,
            text: data.marqueeText || marquee.text,
          });
        }
      })
      .catch(() => {});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${
        scrolled
          ? "shadow-md border-b border-neutral-200"
          : "border-b border-neutral-100"
      }`}
    >
      {marquee.enabled && marquee.text && (
        <div className="bg-[#141414] py-1.5 text-xs font-semibold text-white">
          <marquee
            scrollamount="5"
            onMouseEnter={(e: React.MouseEvent<HTMLElement>) => (e.currentTarget as unknown as { stop: () => void }).stop()}
            onMouseLeave={(e: React.MouseEvent<HTMLElement>) => (e.currentTarget as unknown as { start: () => void }).start()}
          >
            {marquee.text}
          </marquee>
        </div>
      )}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02]"
          aria-label="Quiet Hiring Home"
        >
          <img
            src="/images/logo.jpg"
            alt="Quiet Hiring Logo"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-[#D91414]"
                    : "text-[#141414] hover:text-[#D91414]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-[#D91414] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://whatsapp.com/channel/0029VbC7L8GEwEjqdPReht1B"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1ebe57] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Channel
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#141414] hover:bg-neutral-100 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          mobileOpen ? "max-h-80 border-t border-neutral-100" : "max-h-0"
        }`}
      >
        <div className="space-y-1 bg-white px-4 py-4">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-base font-semibold transition-colors ${
                  isActive
                    ? "bg-red-50 text-[#D91414]"
                    : "text-[#141414] hover:bg-neutral-50 hover:text-[#D91414]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <a
              href="https://whatsapp.com/channel/0029VbC7L8GEwEjqdPReht1B"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1ebe57]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Channel
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
