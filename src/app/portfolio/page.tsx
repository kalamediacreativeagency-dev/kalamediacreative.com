import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getDb, getSettingsMap } from "@/lib/db";
import type { PortfolioItem } from "@/lib/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Portfolio — Kala Media Creative",
};

export default function PortfolioPage() {
  const db = getDb();
  const s = getSettingsMap();
  const portfolios = db
    .prepare("SELECT * FROM portfolios ORDER BY sort_order ASC, id ASC")
    .all() as PortfolioItem[];

  return (
    <div className="min-h-screen bg-[#03040C] text-white">
      <Navbar settings={s} />
      <main id="content" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <span className="inline-block rounded-full border border-[#998058]/40 bg-[#998058]/10 px-4 py-1.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#998058]">
          {s.portfolio_label || "Hasil Kerja Kita"}
        </span>
        <h1 className="mt-5 font-heading text-4xl font-extrabold md:text-6xl">
          {s.portfolio_headline || "Jejak Langkah Kreatif"}
        </h1>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {portfolios.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:border-[#998058]/50"
            >
              <div className="relative aspect-[16/10] bg-[#0b0d17]">
                <Image
                  src={item.image_url || "/images/2026_08_Kala_webdev-Fixs.co_.id-2.png"}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-3.5 py-1 font-ui text-xs backdrop-blur-md">
                  {item.category}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 p-6">
                <h2 className="font-heading text-xl font-bold">{item.title}</h2>
                {item.project_url && item.project_url !== "/portfolio" && (
                  <a
                    href={item.project_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#998058]/50 text-[#998058] transition hover:bg-[#998058] hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer settings={s} />
    </div>
  );
}
