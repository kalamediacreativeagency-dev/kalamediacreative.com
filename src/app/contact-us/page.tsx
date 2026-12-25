import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSettingsMap } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact Us — Kala Media Creative",
};

export default function ContactUsPage() {
  const s = getSettingsMap();
  const waNum = s.whatsapp_number || "628881124215";
  const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
    "Halo Kala Media! Mau tanya strategi scale-up bisnis dong"
  )}`;

  return (
    <div className="min-h-screen bg-[#03040C] text-white">
      <Navbar settings={s} />
      <main id="content" className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-28">
        <span className="inline-block rounded-full border border-[#998058]/40 bg-[#998058]/10 px-4 py-1.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#998058]">
          Contact Us
        </span>
        <h1 className="mt-5 font-heading text-4xl font-extrabold md:text-6xl">
          Ngobrol Santai, Eksekusi Serius.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-[#ADADAD]">
          Ceritakan target bisnismu — kita bantu racik strateginya sambil ngopi!
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <Phone className="h-6 w-6 text-[#998058]" />
            <h2 className="mt-4 font-heading text-lg font-bold">Telepon / WhatsApp</h2>
            <p className="mt-2 text-sm text-[#ADADAD]">{s.contact_phone || "(+62) 888-1124-21"}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <Mail className="h-6 w-6 text-[#998058]" />
            <h2 className="mt-4 font-heading text-lg font-bold">Email</h2>
            <p className="mt-2 text-sm text-[#ADADAD] break-all">
              {s.contact_email || "support@kalamediacreative.com"}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <MapPin className="h-6 w-6 text-[#998058]" />
            <h2 className="mt-4 font-heading text-lg font-bold">Lokasi</h2>
            <p className="mt-2 text-sm text-[#ADADAD]">
              {s.contact_address || "BSD City, tangerang Indonesia"}
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-[#998058]/40 bg-gradient-to-r from-[#998058]/20 to-white/[0.04] p-8 md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold md:text-3xl">
                Langsung Chat via WhatsApp
              </h2>
              <p className="mt-2 text-sm text-[#ADADAD]">
                Fast response untuk diskusi kebutuhan konten, iklan, website, atau branding.
              </p>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#998058] px-7 py-4 font-ui text-sm font-bold text-white transition hover:bg-[#b89c6f]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat WhatsApp Sekarang</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
      <Footer settings={s} />
    </div>
  );
}
