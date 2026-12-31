"use client";

import { useEffect, useState, FormEvent } from "react";
import { usePathname } from "next/navigation";
import { X, Send, CheckCircle2, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029VbC7L8GEwEjqdPReht1B";

export default function WelcomeModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [modalImageUrl, setModalImageUrl] = useState("");
  const [modalMode, setModalMode] = useState<"form" | "banner">("form");
  const [modalAspect, setModalAspect] = useState<"horizontal" | "vertical">("horizontal");
  const [modalBadge, setModalBadge] = useState("100% Free Job Assistance");
  const [modalTitle, setModalTitle] = useState("Looking for Your Next Job?");
  const [modalSubtitle, setModalSubtitle] = useState(
    "Quick enquiry bhejein ya hamara WhatsApp Channel join karein — ₹0 Placement Fee."
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      if (pathname === "/") setOpen(true);
      const cached = localStorage.getItem("qh_settings_cache");
      if (cached) {
        try {
          const data = JSON.parse(cached);
          if (data?.modalImageUrl) setModalImageUrl(data.modalImageUrl);
          if (data?.modalMode) setModalMode(data.modalMode);
          if (data?.modalAspect) setModalAspect(data.modalAspect);
          if (data?.modalBadge) setModalBadge(data.modalBadge);
          if (data?.modalTitle) setModalTitle(data.modalTitle);
          if (data?.modalSubtitle) setModalSubtitle(data.modalSubtitle);
          if (pathname === "/") setOpen(true);
        } catch {}
      }
    }
    fetch("https://quiet-hiring-backend.onrender.com/api/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          try {
            localStorage.setItem("qh_settings_cache", JSON.stringify(data));
          } catch {}
          if (data.modalImageUrl) setModalImageUrl(data.modalImageUrl);
          if (data.modalMode) setModalMode(data.modalMode);
          if (data.modalAspect) setModalAspect(data.modalAspect);
          if (data.modalBadge) setModalBadge(data.modalBadge);
          if (data.modalTitle) setModalTitle(data.modalTitle);
          if (data.modalSubtitle) setModalSubtitle(data.modalSubtitle);
        }
      })
      .catch(() => { })
      .finally(() => setSettingsLoaded(true));
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/" && settingsLoaded) {
      setOpen(true);
    }
  }, [pathname, settingsLoaded]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await fetch("https://quiet-hiring-backend.onrender.com/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, role }),
      });
    } catch {
      // Proceed even if backend is offline
    }
    setSubmitted(true);
    window.open(WHATSAPP_CHANNEL_URL, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (open && modalMode === "banner") {
      const end = Date.now() + 1800;
      const colors = ["#D91414", "#FFD700", "#25D366", "#FFFFFF", "#FF4D4D"];
      (function frame() {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 65,
          origin: { x: 0, y: 0.7 },
          colors,
          zIndex: 60,
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 65,
          origin: { x: 1, y: 0.7 },
          colors,
          zIndex: 60,
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      })();
    }
  }, [open, modalMode]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      {modalMode === "banner" && (
        <>
          <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            <div className="absolute -top-20 left-1/4 h-80 w-80 animate-pulse rounded-full bg-[#D91414]/35 blur-3xl" />
            <div className="absolute -bottom-20 right-1/4 h-80 w-80 animate-pulse rounded-full bg-amber-400/30 blur-3xl" />
            <div className="absolute top-1/3 right-10 h-64 w-64 animate-pulse rounded-full bg-[#25D366]/25 blur-3xl" />
          </div>
          {/* Left & Right Party Popper Cannons */}
          <div className="pointer-events-none fixed bottom-6 left-6 z-[60] hidden text-5xl drop-shadow-lg sm:block animate-bounce">
            🎉
          </div>
          <div className="pointer-events-none fixed bottom-6 right-6 z-[60] hidden text-5xl drop-shadow-lg sm:block -scale-x-100 animate-bounce">
            🎉
          </div>
        </>
      )}
      <div
        className={`animate-modal-zoom relative z-[60] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl max-h-[90vh] overflow-y-auto ${modalMode === "banner" ? "max-w-xl" : "max-w-md"
          }`}
      >
        {/* Top Dark Header */}
        <div className="relative bg-[#141414] px-6 py-5 text-white">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="pr-10">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D91414] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>{modalBadge}</span>
            </div>
          </div>
          <h2
            id="welcome-modal-title"
            className="mt-3 text-xl font-bold tracking-tight"
          >
            {modalTitle}
          </h2>
          <p className="mt-1 text-xs text-neutral-300">
            {modalSubtitle}
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {modalImageUrl && (
            <img
              src={modalImageUrl}
              alt="Quiet Hiring Announcement"
              className={`mb-4 w-full rounded-2xl border border-neutral-100 bg-neutral-50 ${modalMode === "banner"
                  ? modalAspect === "vertical"
                    ? "max-h-[480px] object-contain"
                    : "aspect-video object-cover"
                  : modalAspect === "vertical"
                    ? "max-h-[360px] object-contain"
                    : "h-40 object-cover"
                }`}
            />
          )}
          {modalMode === "banner" ? null : submitted ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#25D366]" />
              <h3 className="mt-3 text-lg font-bold text-[#141414]">
                Thank You, {name || "Candidate"}!
              </h3>
              <p className="mt-1.5 text-xs text-neutral-600">
                Aapki enquiry receive ho gayi hai. Daily job updates ke liye
                neeche WhatsApp Channel zaroor join karein.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] outline-none transition-colors focus:border-[#D91414]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-700">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] outline-none transition-colors focus:border-[#D91414]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-700">
                  Preferred Job Role / City
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. IT Support, HR, Delhi NCR"
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] outline-none transition-colors focus:border-[#D91414]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D91414] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#b30f0f]"
              >
                <Send className="h-4 w-4" />
                Submit Free Enquiry
              </button>
            </form>
          )}

          {/* Divider */}
          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-neutral-200" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Instant Updates
            </span>
            <div className="h-px flex-1 bg-neutral-200" />
          </div>

          {/* WhatsApp Channel Join Button */}
          <a
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-md shadow-green-600/20 transition-all hover:bg-[#1ebe57]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Join Official WhatsApp Channel
          </a>
        </div>
      </div>
    </div>
  );
}
