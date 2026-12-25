"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/lib/types";

interface ServicesShowcaseProps {
  services: ServiceItem[];
  buttonLabel: string;
}

export default function ServicesShowcase({ services, buttonLabel }: ServicesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] || services[0];

  if (!active) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left: List */}
      <div className="space-y-4 lg:col-span-7">
        {services.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group w-full rounded-2xl border p-6 text-left transition-all ${
                isActive
                  ? "border-[#998058]/60 bg-gradient-to-r from-[#998058]/15 via-white/[0.05] to-transparent shadow-lg shadow-[#998058]/5"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span
                    className={`mt-1 shrink-0 font-ui text-xs font-semibold tracking-widest ${
                      isActive ? "text-[#998058]" : "text-white/40"
                    }`}
                  >
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white md:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#ADADAD]">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`mt-1 h-5 w-5 shrink-0 transition ${
                    isActive
                      ? "translate-x-0.5 -translate-y-0.5 text-[#998058]"
                      : "text-white/30 group-hover:text-white"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Visual preview card */}
      <div className="lg:col-span-5">
        <div className="sticky top-28 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0b0d17]">
            <Image
              src={active.image_url || "/images/2026_08_Kala_webdev-Fixs.co_.id-2.png"}
              alt={active.title}
              fill
              className="object-cover transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/20 bg-black/60 px-3.5 py-1 font-ui text-xs font-medium text-white backdrop-blur-md">
                {active.tags || "Social Media, Graphic Design"}
              </span>
              <span className="font-ui text-xs font-semibold tracking-widest text-[#998058]">
                {active.code}
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 px-2 pb-2">
            <div>
              <p className="font-heading text-lg font-bold text-white">{active.title}</p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#998058]/60 bg-[#998058]/15 px-4 py-2 font-ui text-xs font-semibold text-white transition hover:bg-[#998058]"
            >
              <span>{buttonLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
