import { getDb, getSettingsMap } from "@/lib/db";
import type { FaqItem } from "@/lib/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "FAQ's — Kala Media Creative",
};

export default function FaqsPage() {
  const db = getDb();
  const s = getSettingsMap();
  const faqs = db.prepare("SELECT * FROM faqs ORDER BY sort_order ASC, id ASC").all() as FaqItem[];

  return (
    <div className="min-h-screen bg-[#03040C] text-white">
      <Navbar settings={s} />
      <main id="content" className="mx-auto max-w-4xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-[#998058]/40 bg-[#998058]/10 px-4 py-1.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#998058]">
            FAQ&apos;s
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold md:text-6xl">
            Pertanyaan yang Sering Ditanyain
          </h1>
          <p className="mt-4 text-[#ADADAD]">
            Masih ada yang bikin penasaran? Cek jawaban singkat kami di bawah ini.
          </p>
        </div>

        <FaqAccordion faqs={faqs} />
      </main>
      <Footer settings={s} />
    </div>
  );
}
