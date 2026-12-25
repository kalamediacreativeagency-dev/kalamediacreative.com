"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { WhyUsItem } from "@/lib/types";

function parseJsonArray(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export default function WhyUsAccordion({ items }: { items: WhyUsItem[] }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const points = parseJsonArray(item.points_json);

        return (
          <div
            key={item.id}
            className={`group transition-colors duration-300 ${
              isOpen ? "bg-white/[0.03]" : "bg-transparent hover:bg-[#998058]/[0.05]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-6 px-4 py-8 text-left md:px-8 md:py-10"
            >
              <div className="flex items-baseline gap-5 md:gap-8">
                <span className="font-ui text-sm font-medium tracking-widest text-[#998058] transition group-hover:tracking-[0.22em]">
                  {item.code}
                </span>
                <h3 className="font-ui text-2xl font-normal text-white transition-transform duration-300 group-hover:translate-x-1 md:text-4xl">
                  {item.title}
                </h3>
              </div>

              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 border-[#998058]/60 bg-[#998058]/15"
                    : "border-white/15 bg-white/5 group-hover:border-[#998058] group-hover:bg-[#998058]/10"
                }`}
              >
                {isOpen ? (
                  <Minus className="h-5 w-5 text-[#998058]" />
                ) : (
                  <Plus className="h-5 w-5 text-white/80 transition group-hover:text-[#998058]" />
                )}
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-6 px-4 pb-10 md:grid-cols-12 md:px-8 md:pb-12">
                  <div className="md:col-span-1" />
                  <div className="space-y-6 md:col-span-11">
                    <p className="max-w-3xl text-base leading-relaxed text-[#ADADAD]">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1">
                      {points.map((pt, i) => (
                        <div
                          key={i}
                          className="inline-flex items-center gap-2.5 font-ui text-sm text-white/90 transition hover:translate-x-0.5 hover:text-[#b89c6f]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#998058]" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
