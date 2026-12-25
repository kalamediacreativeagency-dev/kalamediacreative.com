import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDb, getSettingsMap } from "@/lib/db";
import type { ClientItem } from "@/lib/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CountUpNumber from "@/components/CountUpNumber";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About Us — Kala Media Creative",
};

export default function AboutUsPage() {
  const db = getDb();
  const s = getSettingsMap();
  const clients = db.prepare("SELECT * FROM clients ORDER BY sort_order ASC").all() as ClientItem[];

  return (
    <div className="min-h-screen bg-[#03040C] text-white">
      <Navbar settings={s} />
      <main id="content" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <span className="inline-block rounded-full border border-[#998058]/40 bg-[#998058]/10 px-4 py-1.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#998058]">
          About Us
        </span>
        <h1 className="mt-5 max-w-4xl font-heading text-4xl font-extrabold leading-tight md:text-6xl">
          {s.value_headline || "Brand Beneran Dilirik & Berdampak!"}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#ADADAD]">
          {s.value_description ||
            "Kami fokus pada tiga hal: visibility yang oke, pesan yang jelas, dan storytelling yang ngena."}
        </p>

        {/* Founders grid using real extracted photos */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]">
            <div className="relative aspect-[4/3] bg-[#0b0d17]">
              <Image
                src="/images/2026_06_kalafounder_11.jpg"
                alt="Founder Kala Media Creative"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between p-6">
              <div>
                <h2 className="font-heading text-xl font-bold">Muhammad Ilham</h2>
                <p className="text-sm text-[#998058]">Co-Founder — Kala Media Creative</p>
              </div>
              <a
                href="https://www.instagram.com/4018.ilham/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#ADADAD] hover:border-[#998058] hover:text-white"
              >
                <span>IG</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]">
            <div className="relative aspect-[4/3] bg-[#0b0d17]">
              <Image
                src="/images/2026_06_kalafounder_22.jpg"
                alt="Co-Founder Kala Media Creative"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between p-6">
              <div>
                <h2 className="font-heading text-xl font-bold">MHA Fadhli</h2>
                <p className="text-sm text-[#998058]">Co-Founder — Kala Media Creative</p>
              </div>
              <a
                href="https://www.instagram.com/mha_fadhli/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#ADADAD] hover:border-[#998058] hover:text-white"
              >
                <span>IG</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
          {[
            { v: s.stat_1_value || "100", suf: s.stat_1_suffix || "+", l: s.stat_1_label || "Konten Udah Tayang" },
            { v: s.stat_2_value || "5", suf: s.stat_2_suffix || "+", l: s.stat_2_label || "Tim Spesialis Standby" },
            { v: s.stat_3_value || "98", suf: s.stat_3_suffix || "%", l: s.stat_3_label || "Klien Pasti Puas" },
            { v: s.stat_4_value || "100", suf: s.stat_4_suffix || "+", l: s.stat_4_label || "Proyek Beres" },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <p className="font-heading text-4xl font-extrabold">
                <CountUpNumber target={Number(stat.v)} suffix={stat.suf} />
              </p>
              <p className="mt-2 text-sm text-[#ADADAD]">{stat.l}</p>
            </div>
          ))}
        </div>

        {/* Client logos */}
        <div className="mt-20">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            {s.clients_headline || "Brand yang Udah Naik Kelas"}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {clients.map((c) => (
              <div key={c.id} className="flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Image
                  src={c.logo_url}
                  alt={c.name}
                  width={140}
                  height={60}
                  className={`max-h-12 w-auto object-contain ${
                    c.style === "square" ? "rounded-lg" : "brightness-0 invert opacity-80"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full bg-[#998058] px-7 py-4 font-ui text-sm font-bold text-white transition hover:bg-[#b89c6f]"
          >
            <span>Ngobrol Yuk!</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
      <Footer settings={s} />
    </div>
  );
}
