import { pageMetadata } from "@/seo";
﻿import PolicyPage from "@/components/PolicyPage";

export const metadata = pageMetadata(
  "/privacy-policy",
  "Privacy Policy",
  "How the Quiet Hiring contact form works and what happens when you share an enquiry or CV.",
);

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="You can browse the directory and read our guides without creating an account. You choose what to share when you contact us."
      scene="review"
      sections={[
        ["What you share", "The enquiry form asks for your name, email address, enquiry topic and message. A phone number is optional. You can add a CV or portfolio in your email app. Leave out passwords, banking details and identity documents."],
        ["Drafting and copying an enquiry", "Open email draft passes your details to your email app. Copy enquiry places the text on your device’s clipboard. Neither button submits your message to a website database. Quiet Hiring receives your enquiry when you send the email."],
        ["How we use your email", "We use the details you send to respond to your enquiry, review your profile and discuss relevant opportunities. If you want an introduction, ask which employer would receive your information and specify which documents you want shared."],
        ["Email and attachments", "Our contact address uses Gmail. Messages and attachments may remain in the sender’s and recipient’s mailboxes. Closing the website does not remove saved drafts or sent messages."],
        ["Website requests", "The company search filters listings in your browser. The site loads fonts from Google Fonts, so your browser connects to Google to request those files. Website hosting and font services may receive technical details such as your IP address and browser information."],
        ["Managing your information", "To ask what information we hold, correct your details, request deletion or ask us to stop contacting you, email us from the address you used for your enquiry. Include the original subject or approximate date so we can locate the message. For applications sent directly to an employer, contact that employer separately."],
      ]}
    />
  );
}
