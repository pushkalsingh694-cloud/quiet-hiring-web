import type { Metadata } from "next";
import { origin } from "@/seo";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import WelcomeModal from "@/components/WelcomeModal";

export const metadata: Metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title: "Quiet Hiring | Free Job Assistance & Career Opportunities in India",
  description:
    "Quiet Hiring helps candidates across India (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune & Remote) discover job opportunities and connect with hiring organisations with zero placement fee.",
  keywords: [
    "Quiet Hiring",
    "free job assistance India",
    "zero placement fee jobs",
    "MNC jobs India",
    "fresher jobs Delhi NCR",
    "IT jobs Bengaluru",
    "job opportunities Mumbai",
    "career guidance India",
    "free job consultancy",
    "startup jobs India",
  ],
  authors: [{ name: "Quiet Hiring" }],
  robots: { index: true, follow: true },
  icons: {
    icon: "/images/favicon.jpg",
  },
  openGraph: {
    title: "Quiet Hiring | Free Job Assistance & Career Opportunities",
    description:
      "Discover job opportunities across MNCs, mid-sized companies & startups. 100% free candidate job assistance — zero placement fee.",
    type: "website",
    images: ["/images/logo.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quiet Hiring | Free Job Assistance & Career Opportunities",
    description:
      "Discover job opportunities across MNCs, mid-sized companies & startups. Zero placement fee for candidates.",
    images: ["/images/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-[#141414] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Quiet Hiring",
              url: origin,
              logo: origin && origin + "/images/logo.jpg",
              email: "quiethiring@gmail.com",
              areaServed: "India",
            }),
          }}
        />
        <Navbar />
        <WelcomeModal />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Floating WhatsApp Channel Button */}
        <a
          href="https://whatsapp.com/channel/0029VbC7L8GEwEjqdPReht1B"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join Quiet Hiring WhatsApp Channel"
          className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-600/30 transition-all duration-300 hover:scale-110 hover:bg-[#1ebe57] active:scale-95"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-25" />
          <WhatsAppIcon className="relative h-7 w-7" />
        </a>
      </body>
    </html>
  );
}
