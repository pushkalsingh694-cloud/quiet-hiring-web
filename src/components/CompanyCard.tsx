"use client";

import { useState } from "react";
import { CompanyItem } from "@/data/companies";
import { Building2 } from "lucide-react";

export default function CompanyCard({ company }: { company: CompanyItem }) {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="group card-hover relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6">
      {/* Top red accent bar that slides in on hover */}
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#D91414] transition-transform duration-300 group-hover:scale-x-100" />

      <div className="flex items-start justify-between gap-4">
        {company.logo && !imgError ? (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-100 bg-white p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-110">
            <img
              src={company.logo}
              alt={`${company.name} logo`}
              onError={() => setImgError(true)}
              className="h-full w-full object-contain"
            />
          </div>
        ) : (
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tracking-tight text-white shadow-sm transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: company.accentColor }}
          >
            {company.initials}
          </div>
        )}
        <span className="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-semibold text-neutral-700 transition-colors group-hover:bg-red-50 group-hover:text-[#D91414]">
          {company.category}
        </span>
      </div>

      <div className="mt-5">
        <h3 className="text-base font-bold text-[#141414] transition-colors group-hover:text-[#D91414]">
          {company.name}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-neutral-500">
          <Building2 className="h-3.5 w-3.5 text-neutral-400" />
          {company.industry}
        </p>
      </div>
    </div>
  );
}
