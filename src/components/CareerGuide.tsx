import CareerScene, { type Scene } from "./CareerScene";

type Guide = {
  heading: string;
  intro: string;
  cards: [Scene, string, string, string][];
};

const guides = {
  home: {
    heading: "Build a stronger application",
    intro: "Start with one role you like. Work through these examples before you send your CV, then come back when you hear from the team.",
    cards: [
      ["compare", "Narrow down your options", "Write down two roles and compare a typical day in each. A support associate might resolve customer issues, while an operations associate might track orders and fix delays.", "Pick the tasks you enjoy. Look for those verbs in job descriptions, even if the titles vary."],
      ["skills", "Give a skill some context", "Instead of listing Excel alone, explain what you used it for. For example, “I used pivot tables to spot duplicate orders in our weekly sales report.”", "If you are applying for your first role, draw on a college assignment, volunteer work or a personal project."],
      ["portfolio", "Show one piece of work", "Choose a sample that answers a question the employer might ask. A designer could show two versions of a checkout screen and explain why the second is easier to use.", "Add a short caption about your contribution. Open the link in a private window to check that the team can view it."],
      ["notes", "Read your CV like a recruiter", "Look at the top third of your first page. Can someone quickly find your target role, most relevant experience and a way to contact you?", "Save a PDF with a clear name like Asha_Rao_Analyst.pdf. Open it on your phone to check the spacing and links."],
      ["path", "Prepare for a career switch", "Connect a familiar task to the new role. A teacher moving into customer training could describe how they designed lessons and adapted them after student feedback.", "Choose one skill you still need and a small project that lets you practise it."],
      ["calendar", "Keep track after applying", "Record the company, job title, application date and next step in one place. Save the job description so you can revisit it before the interview.", "If a recruiter gave you a date, wait until it passes before checking in. Mention the role and ask whether the timeline has changed."],
    ],
  },
  about: {
    heading: "What happens behind the scenes?",
    intro: "Quiet Hiring helps you explain your experience and explore relevant opportunities. You choose which roles to pursue, and employers make hiring decisions.",
    cards: [
      ["path", "Start with your priorities", "Tell us what you want from your next role. A shorter commute, a different shift or a chance to work with a new tool can all change which roles make sense.", "Separate the things you need from the things you would like. That gives us a starting point for the search."],
      ["guidance", "Make your experience visible", "We can help you identify work that deserves more space on your CV. For example, handling customer requests may also involve tracking response times and training new colleagues.", "Tell us which responsibilities were yours so your application reflects your actual contribution."],
      ["meeting", "Understand the handover", "When a relevant opportunity comes up, check the employer, responsibilities and interview format. Ask us about anything that is unclear before you proceed.", "The employer sets the selection criteria and decides whom to interview. We cannot guarantee a shortlist or an offer."],
      ["cost", "Know what is free", "You can contact the team, share your profile and ask for CV guidance without a registration or placement fee.", "If someone asks you to pay for an introduction in our name, stop and check with us through the contact page."],
    ],
  },
  companies: {
    heading: "From directory to shortlist",
    intro: "A company listing gives you a place to begin your research. Check the specific vacancy and its current requirements before applying.",
    cards: [
      ["compare", "Compare two teams", "Look beyond company size. Ask who sets priorities, how the team shares work and which decisions you would make yourself.", "For each role, write one sentence about what you would own after your first three months."],
      ["roles", "Search beyond one title", "If you enjoy helping customers, try customer success, client services and support associate. Read the responsibilities to see how much time goes into calls, onboarding or renewals.", "Use the directory to find industries you like. Check each employer’s careers page for current job titles."],
      ["notes", "Check the practical details", "Confirm the office location, shift timings, remote policy and expected joining date. For hybrid work, ask how often the team meets in person.", "Mark each item as confirmed or still open. Bring the unanswered questions to your first conversation."],
      ["practice", "Explain your interest", "Choose one company project or product you genuinely use. Describe a problem it solves and connect it to something you have done.", "Try this prompt in your own words. “I noticed your team works on ___. In my last project I tackled a similar problem by ___.”"],
    ],
  },
  contact: {
    heading: "What should I send?",
    intro: "Use these examples as starting points. Replace the sample details with your own and include one question you want the team to answer.",
    cards: [
      ["mail", "For your first job", "“Hi, I’m Priya, a commerce graduate in Pune looking for junior accounts roles. I used Excel to reconcile invoices during my internship. Could you review my attached CV?”", "Include your graduation date, preferred location and one example of relevant work."],
      ["review", "For a change of role", "“I have three years of retail experience and want to move into customer support in Jaipur. I handled returns and trained new staff. Which skills should I highlight?”", "Mention the type of work you want next and when you can join."],
      ["calendar", "For an application update", "“I shared my CV for the operations associate role on Monday. Is there an updated interview timeline, or would another work sample help?”", "Reply in the original conversation. Include the company name and job reference if you have them."],
      ["notes", "Before you press send", "Attach the latest CV, check your phone number and make sure any portfolio links open. A short introduction is enough to start a conversation.", "Leave passwords, banking details and identity documents out of your initial message."],
    ],
  },
} satisfies Record<string, Guide>;

export default function CareerGuide({ page }: { page: keyof typeof guides }) {
  const { heading, intro, cards } = guides[page];
  return (
    <section className="border-t border-neutral-100 bg-[#faf8f6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{heading}</h2>
          <p className="mt-4 leading-7 text-neutral-600">{intro}</p>
        </div>
        <div className={`grid items-start gap-6 md:grid-cols-2 ${page === "home" ? "lg:grid-cols-3" : ""}`}>
          {cards.map(([scene, title, description, tip]) => (
            <article key={scene} className="rounded-[2rem] border border-neutral-200 bg-white p-4 shadow-sm">
              <CareerScene scene={scene} />
              <div className="px-2 pt-6 pb-2 sm:px-4">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{description}</p>
                <p className="mt-5 border-l-2 border-red-500 pl-4 text-sm leading-6 font-medium">{tip}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
