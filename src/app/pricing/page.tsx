import { getDb, getSettingsMap } from "@/lib/db";
import type { PricingPackage } from "@/lib/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingTabs from "@/components/PricingTabs";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pricing — Kala Media Creative",
};

export default function PricingPage() {
  const db = getDb();
  const s = getSettingsMap();
  const allPricing = db
    .prepare("SELECT * FROM pricing_packages ORDER BY sort_order ASC, id ASC")
    .all() as PricingPackage[];
  const mainPackages = allPricing.filter((p) => p.group_type !== "addon");
  const addonPackages = allPricing.filter((p) => p.group_type === "addon");

  return (
    <div className="min-h-screen bg-[#03040C] text-white">
      <Navbar settings={s} />
      <main id="content" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#998058]/40 bg-[#998058]/10 px-4 py-1.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#998058]">
            {s.pricing_label || "Pilihan Paket"}
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold md:text-6xl">
            {s.pricing_headline || "Paket Fleksibel, Hasil Maksimal!"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[#ADADAD]">
            Pilih paket bulanan atau layanan tambahan sesuai kebutuhan scale-up bisnis kamu.
          </p>
        </div>

        <PricingTabs
          mainPackages={mainPackages}
          addonPackages={addonPackages}
          addonHeadline={s.pricing_addon_headline || "Butuh Tambahan Amunisi?"}
          showAll
        />
      </main>
      <Footer settings={s} />
    </div>
  );
}
