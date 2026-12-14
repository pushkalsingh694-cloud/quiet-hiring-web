import { pageMetadata } from "@/seo";
﻿import PolicyPage from "@/components/PolicyPage";

export const metadata = pageMetadata(
  "/terms-and-conditions",
  "Terms & Conditions",
  "How Quiet Hiring provides free job assistance and what to check before applying.",
);

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro="These terms explain what you can expect when you browse Quiet Hiring, ask for career guidance or share your CV."
      scene="notes"
      sections={[
        ["Free candidate support", "Quiet Hiring offers independent job search assistance, CV guidance and interview preparation. We charge candidates no registration or placement fee. If anyone asks for payment in our name, contact us directly before proceeding."],
        ["Company listings", "The directory gives examples of organisations whose opportunities may be shared. A listing does not establish a partnership, endorsement or current vacancy. Check the role, location, application deadline and eligibility with the employer."],
        ["Hiring decisions", "Each employer decides whom to interview and hire. Sharing your CV or receiving guidance does not guarantee an interview, job offer, salary or start date."],
        ["Your application", "Provide accurate information about your qualifications and experience. Only share documents and work samples you have permission to use. Remove confidential client or employer information before sharing a portfolio."],
        ["Career resources", "Our guides and sample answers are starting points for your own preparation. Adapt them to your experience and follow the instructions for each vacancy."],
        ["Applying elsewhere", "If you apply through an employer or a separate recruitment service, review its terms and privacy policy before sending personal information. Check who will receive your documents."],
      ]}
    />
  );
}
