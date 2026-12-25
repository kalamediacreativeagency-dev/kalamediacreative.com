"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import type { PricingPackage } from "@/lib/types";

interface PricingTabsProps {
  mainPackages: PricingPackage[];
  addonPackages: PricingPackage[];
  addonHeadline?: string;
  showAll?: boolean;
}

function parseFeatures(json: string): string[] {
  try {
    const arr = JSON.parse(json);
    return Array.isArray(arr) ? arr.map(String) : [];
  } catch {
    return [];
  }
}

function PackageCardInner({ pkg }: { pkg: PricingPackage }) {
  const features = parseFeatures(pkg.features_json);
  const waHref =
    pkg.cta_url ||
    `https://wa.me/628881124215?text=${encodeURIComponent(
      `Halo Kala Media! Saya tertarik dengan paket ${pkg.name}`
    )}`;

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-ui text-2xl font-normal text-white md:text-3xl">
          {pkg.name}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#ADADAD] md:text-base">
          {pkg.subtitle}
        </p>
      </div>

      <div>
        <p className="mb-4 font-ui text-sm font-medium text-[#998058]">Dapat apa aja sih?:</p>
        <ul className="grid gap-x-8 gap-y-3.5 md:grid-cols-2">
          {features.map((feat, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-white/90">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#998058]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom full-width inset darker pill bar */}
      <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#03040C]/80 px-6 py-5 sm:flex-row sm:items-center md:px-8">
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          <span className="font-ui text-3xl font-normal tracking-tight text-white md:text-[40px]">
            {pkg.price_label}
          </span>
          <span className="font-ui text-sm text-[#ADADAD] md:text-base">{pkg.price_unit}</span>
        </div>

        <a href={waHref} target="_blank" rel="noreferrer" className="kmc-pill-cta shrink-0">
          <span className="kmc-pill-cta-icon">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <span className="kmc-pill-cta-label">{pkg.cta_text || "Gas Paket Ini"}</span>
        </a>
      </div>
    </div>
  );
}

export default function PricingTabs({
  mainPackages,
  addonPackages,
  addonHeadline = "Butuh Tambahan Amunisi?",
  showAll = false,
}: PricingTabsProps) {
  const [activeMain, setActiveMain] = useState(0); // Default RINTISAN matching original
  const [activeAddon, setActiveAddon] = useState(0); // Default LAPAK SIAP JALAN

  if (showAll) {
    return (
      <div className="space-y-16">
        <div className="space-y-6">
          {mainPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-3xl border border-white/10 bg-[#0a0b10] p-7 md:p-10"
            >
              <PackageCardInner pkg={pkg} />
            </div>
          ))}
        </div>

        {addonPackages.length > 0 && (
          <div>
            <div className="mb-8 text-center">
              <h3 className="font-ui text-3xl font-normal text-white md:text-4xl">
                {addonHeadline}
              </h3>
            </div>
            <div className="space-y-6">
              {addonPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-3xl border border-white/10 bg-[#0a0b10] p-7 md:p-10"
                >
                  <PackageCardInner pkg={pkg} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const currentMain = mainPackages[activeMain] || mainPackages[0];
  const currentAddon = addonPackages[activeAddon] || addonPackages[0];

  return (
    <div className="space-y-14">
      {/* Main Packages Card with tabs aligned top-right */}
      {mainPackages.length > 0 && (
        <div className="rounded-3xl border border-white/10 bg-[#0a0b10] p-6 md:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <span className="kmc-eyebrow">Paket Bulanan</span>
            <div className="flex flex-wrap gap-2">
              {mainPackages.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setActiveMain(idx)}
                  className={`rounded-full px-5 py-2 font-ui text-xs font-medium uppercase tracking-wider transition ${
                    idx === activeMain
                      ? "bg-[#998058] text-white"
                      : "border border-white/15 bg-white/[0.04] text-[#ADADAD] hover:border-white/30 hover:text-white"
                  }`}
                >
                  {pkg.name}
                </button>
              ))}
            </div>
          </div>
          {currentMain && (
            <div key={currentMain.id} className="kmc-panel-in">
              <PackageCardInner pkg={currentMain} />
            </div>
          )}
        </div>
      )}

      {/* Add-on Packages Card */}
      {addonPackages.length > 0 && (
        <div className="rounded-3xl border border-white/10 bg-[#0a0b10] p-6 md:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <h3 className="font-ui text-2xl font-normal text-white md:text-3xl">
              {addonHeadline}
            </h3>
            <div className="flex flex-wrap gap-2">
              {addonPackages.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setActiveAddon(idx)}
                  className={`rounded-full px-4 py-2 font-ui text-[11px] font-medium uppercase tracking-wider transition ${
                    idx === activeAddon
                      ? "bg-[#998058] text-white"
                      : "border border-white/15 bg-white/[0.04] text-[#ADADAD] hover:border-white/30 hover:text-white"
                  }`}
                >
                  {pkg.name}
                </button>
              ))}
            </div>
          </div>
          {currentAddon && (
            <div key={currentAddon.id} className="kmc-panel-in">
              <PackageCardInner pkg={currentAddon} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
