"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

const descriptions = {
  about: "An advisor and candidate work through goals, skills and suitable roles.",
  companies: "A candidate explores technology, finance and operations employers.",
  contact: "An advisor asks a candidate about their CV and preferred city.",
  roles: "A candidate explores design, engineering and marketing.",
  cost: "No candidate fees.",
  stories: "Candidates discuss a first role, a career change and a new team.",
  questions: "Candidates ask about fees, applications and accounts.",
  mail: "A message is ready to send.",
  portfolio: "A project dashboard with a bar chart.",
  calendar: "Picking a follow-up date.",
  compare: "Two roles compared across three criteria.",
  path: "Four milestones along a career path.",
  notes: "A checklist fills up.",
  skills: "A candidate describes research, building and testing.",
  values: "An advisor listens, guides and connects.",

  interview: "An interviewer asks what the candidate built. He describes a job search app.",
  guidance: "An advisor checks skills, experience and projects on a CV.",
  explore: "A candidate compares companies.",
  chat: "A candidate sends a CV by chat.",
  review: "An advisor reviews the candidate's profile.",
  meeting: "A candidate meets an interviewer on a video call.",
  practice: "Structure your answer around the problem, your solution and the result.",
};

export type Scene = keyof typeof descriptions;

export default function CareerScene({ scene }: { scene: Scene }) {
  const hero = ["interview", "about", "companies", "contact"].includes(scene);
  const path = `/images/${scene}`;
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl shadow-lg shadow-orange-950/10">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${path}.webp`} />
        <Image
          src={`${path}.${paused ? "webp" : "gif"}`}
          width={hero ? 800 : 480}
          height={hero ? 600 : 270}
          loading={hero ? "eager" : "lazy"}
          unoptimized
          className="w-full"
          alt={descriptions[scene]}
        />
      </picture>
      <button
        type="button"
        className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-white text-neutral-900 shadow hover:bg-red-50 motion-reduce:hidden"
        aria-label={`${paused ? "Play" : "Pause"} ${scene} animation`}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
    </div>
  );
}
