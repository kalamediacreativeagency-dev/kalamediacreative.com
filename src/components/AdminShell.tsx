"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  CreditCard,
  ExternalLink,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Settings,
  ShieldCheck,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/settings", label: "Konten Beranda", icon: Settings },
  { href: "/admin/services", label: "Layanan", icon: Briefcase },
  { href: "/admin/why-us", label: "Kenapa Kami", icon: ShieldCheck },
  { href: "/admin/portfolios", label: "Portofolio", icon: ImageIcon },
  { href: "/admin/pricing", label: "Paket Harga", icon: CreditCard },
  { href: "/admin/testimonials", label: "Testimoni", icon: MessageSquareQuote },
  { href: "/admin/posts", label: "Artikel Blog", icon: FileText },
  { href: "/admin/clients", label: "Logo Klien", icon: Building2 },
  { href: "/admin/faqs", label: "FAQ's", icon: HelpCircle },
];

export default function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-[#03040C] text-white">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#000000] md:flex">
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <img
            src="/images/2026_05_cropped-icon-kmc-white.png"
            alt="KMC"
            className="h-8 w-8 rounded-lg object-contain"
          />
          <div>
            <p className="font-heading text-sm font-bold leading-none text-white">Kala Media CMS</p>
            <p className="mt-1 font-ui text-[10px] uppercase tracking-widest text-[#998058]">
              Admin Panel
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-ui text-sm transition ${
                  active
                    ? "bg-[#998058]/20 font-semibold text-[#b89c6f] ring-1 ring-[#998058]/40"
                    : "text-[#ADADAD] hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-[#ADADAD] transition hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Lihat Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-x-hidden">
        <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#03040C]/90 px-6 py-4 backdrop-blur-lg md:px-8">
          <div>
            <h1 className="font-heading text-2xl font-bold text-white">{title}</h1>
            {subtitle && <p className="mt-0.5 text-xs text-[#ADADAD]">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/admin"
              className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white"
            >
              Dashboard
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-400"
            >
              Keluar
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
