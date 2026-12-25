"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem } from "@/lib/types";

const PRESET_FILTERS = ["All", "Social Media", "Branding", "Graphic Design", "Web Dev"];

export default function PortfolioFilterGrid({ items }: { items: PortfolioItem[] }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return items;
    return items.filter((it) =>
      it.category.toLowerCase().includes(activeFilter.toLowerCase())
    );
  }, [items, activeFilter]);

  return (
    <div>
      {/* Filter pill tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
        {PRESET_FILTERS.map((cat) => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-5 py-2 font-ui text-sm font-normal transition ${
                isActive
                  ? "bg-[#998058] text-white"
                  : "border border-white/10 bg-white/[0.06] text-[#ADADAD] hover:border-white/25 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Clean 3-column centered image grid (centers lone item on row 2 like original) */}
      <div className="flex flex-wrap justify-center gap-6">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={item.project_url || "/portfolio"}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d17] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
          >
            <Image
              src={item.image_url || "/images/2026_08_Kala_webdev-Fixs.co_.id-2.png"}
              alt={item.title}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/15 to-transparent p-5 opacity-0 transition duration-300 group-hover:opacity-100">
              <p className="font-ui text-xs text-[#b89c6f]">{item.category}</p>
              <h3 className="mt-1 font-ui text-lg font-medium text-white">{item.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
