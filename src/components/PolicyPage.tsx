import CareerScene from "./CareerScene";

type PolicyProps = {
  title: string;
  intro: string;
  scene: "notes" | "review";
  sections: [string, string][];
};

export default function PolicyPage({ title, intro, scene, sections }: PolicyProps) {
  return (
    <>
      <header className="bg-[#141414] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-300">Quiet Hiring</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
            <p className="mt-5 max-w-xl leading-7 text-neutral-300">{intro}</p>
            <p className="mt-5 text-sm text-neutral-400">Last updated <time dateTime="2026-12-14">14 December 2026</time></p>
          </div>
          <CareerScene scene={scene} />
        </div>
      </header>
      <article className="mx-auto max-w-3xl divide-y divide-neutral-200 px-5 py-8 sm:px-8 sm:py-12">
        {sections.map(([heading, body]) => (
          <section key={heading} className="py-7">
            <h2 className="text-xl font-bold">{heading}</h2>
            <p className="mt-3 leading-7 text-neutral-700">{body}</p>
          </section>
        ))}
        <section className="py-7">
          <h2 className="text-xl font-bold">Questions or concerns?</h2>
          <p className="mt-3 leading-7 text-neutral-700">
            Email Quiet Hiring at{" "}
            <a className="break-words font-semibold text-red-700 underline underline-offset-4" href="mailto:quiethiring@gmail.com">
              quiethiring@gmail.com
            </a>.
          </p>
        </section>
      </article>
    </>
  );
}
