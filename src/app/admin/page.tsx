import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Briefcase,
  Building2,
  CreditCard,
  Database,
  Download,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  MessageSquareQuote,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import AdminShell from "@/components/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const db = getDb();
  const count = (table: string) =>
    (db.prepare(`SELECT COUNT(*) as c FROM ${table}`).get() as { c: number }).c;

  const cards = [
    { label: "Layanan", value: count("services"), href: "/admin/services", icon: Briefcase },
    { label: "Kenapa Kami", value: count("why_us"), href: "/admin/why-us", icon: ShieldCheck },
    { label: "Portofolio", value: count("portfolios"), href: "/admin/portfolios", icon: ImageIcon },
    { label: "Paket Harga", value: count("pricing_packages"), href: "/admin/pricing", icon: CreditCard },
    { label: "Testimoni", value: count("testimonials"), href: "/admin/testimonials", icon: MessageSquareQuote },
    { label: "Artikel Blog", value: count("posts"), href: "/admin/posts", icon: FileText },
    { label: "Logo Klien", value: count("clients"), href: "/admin/clients", icon: Building2 },
    { label: "FAQ's", value: count("faqs"), href: "/admin/faqs", icon: HelpCircle },
  ];

  return (
    <AdminShell
      title="Dashboard Ringkas"
      subtitle={`Selamat datang kembali, ${user.name} (${user.email})`}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-[#998058]/60 hover:bg-white/[0.06]"
            >
              <div className="flex items-center justify-between">
                <span className="font-ui text-xs font-semibold uppercase tracking-wider text-[#ADADAD]">
                  {c.label}
                </span>
                <Icon className="h-5 w-5 text-[#998058]" />
              </div>
              <p className="mt-4 font-heading text-4xl font-extrabold text-white">{c.value}</p>
            </Link>
          );
        })}
      </div>

      {/* Quick actions + Backup */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#998058]/40 bg-gradient-to-br from-[#998058]/15 to-white/[0.03] p-7">
          <div className="flex items-center gap-3 text-[#b89c6f]">
            <Database className="h-5 w-5" />
            <h2 className="font-heading text-xl font-bold text-white">Backup Database SQLite</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#ADADAD]">
            Unduh salinan lengkap file <code className="text-white">kala.db</code> berisi seluruh
            konten website, paket harga, artikel blog, dan pengaturan CMS.
          </p>
          <a
            href="/api/backup"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#998058] px-6 py-3 font-ui text-sm font-bold text-white transition hover:bg-[#b89c6f]"
          >
            <Download className="h-4 w-4" />
            <span>Download Backup kala.db</span>
          </a>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
          <div className="flex items-center gap-3 text-[#998058]">
            <Settings className="h-5 w-5" />
            <h2 className="font-heading text-xl font-bold text-white">Editor Konten Beranda</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#ADADAD]">
            Ubah teks Hero, Value Prop, angka statistik counter, running marquee, kontak WhatsApp,
            tautan sosial media, dan copyright footer tanpa menyentuh kode.
          </p>
          <Link
            href="/admin/settings"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#998058]/60 bg-[#998058]/15 px-6 py-3 font-ui text-sm font-bold text-white transition hover:bg-[#998058]"
          >
            <span>Buka Pengaturan Beranda</span>
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
