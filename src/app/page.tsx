import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Instagram,
  Layers,
  Megaphone,
  PenTool,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { getDb, getSettingsMap } from "@/lib/db";
import type {
  ClientItem,
  InstagramPostItem,
  PortfolioItem,
  PostItem,
  PricingPackage,
  ServiceItem,
  TestimonialItem,
  WhyUsItem,
} from "@/lib/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CountUpNumber from "@/components/CountUpNumber";
import WhyUsAccordion from "@/components/WhyUsAccordion";
import PortfolioFilterGrid from "@/components/PortfolioFilterGrid";
import PricingTabs from "@/components/PricingTabs";

export const dynamic = "force-dynamic";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ThreadsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
    </svg>
  );
}

const SERVICE_ICONS = [Megaphone, ShoppingBag, Globe, PenTool];

export default function HomePage() {
  const db = getDb();
  const s = getSettingsMap();

  const clients = db.prepare("SELECT * FROM clients ORDER BY sort_order ASC, id ASC").all() as ClientItem[];
  const services = db.prepare("SELECT * FROM services ORDER BY sort_order ASC, id ASC").all() as ServiceItem[];
  const whyUs = db.prepare("SELECT * FROM why_us ORDER BY sort_order ASC, id ASC").all() as WhyUsItem[];
  const portfolios = db.prepare("SELECT * FROM portfolios ORDER BY sort_order ASC, id ASC").all() as PortfolioItem[];
  const allPricing = db
    .prepare("SELECT * FROM pricing_packages ORDER BY sort_order ASC, id ASC")
    .all() as PricingPackage[];
  const mainPackages = allPricing.filter((p) => p.group_type !== "addon");
  const addonPackages = allPricing.filter((p) => p.group_type === "addon");
  const igPosts = db
    .prepare("SELECT * FROM instagram_posts ORDER BY sort_order ASC, id ASC")
    .all() as InstagramPostItem[];
  const testimonials = db
    .prepare("SELECT * FROM testimonials WHERE is_active = 1 ORDER BY id DESC")
    .all() as TestimonialItem[];
  const posts = db
    .prepare("SELECT * FROM posts WHERE is_published = 1 ORDER BY id DESC LIMIT 3")
    .all() as PostItem[];

  const marqueeItems = (
    s.marquee_items ||
    "Strategi Berbasis Data|Eksekusi Kreatif|Hasil Nyata|Solusi Digital Terintegrasi|Pertumbuhan Bisnis"
  )
    .split("|")
    .map((x) => x.trim())
    .filter(Boolean);

  const primaryTestimonial = testimonials[0];

  return (
    <div className="min-h-screen bg-[#03040C] text-white">
      <Navbar settings={s} />

      <main id="content">
        {/* B. HERO SECTION — Mobile clean flex stack, Desktop 740px exact 1:1 */}
        <section className="relative min-h-[680px] overflow-hidden bg-[#03040C] pt-24 md:h-[720px] md:min-h-0 lg:h-[740px]">
          {/* Warm diagonal background image */}
          <div className="absolute inset-0">
            <Image
              src={s.hero_bg_image || "/images/2026_05_bg-main.jpg"}
              alt=""
              fill
              priority
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#03040C]/40 via-[#03040C]/25 to-[#03040C]" />
          </div>

          {/* Centered close-up portrait cropped at upper chest/shoulder */}
          <div className="pointer-events-none absolute inset-x-0 top-6 flex h-[138%] justify-center">
            <div className="kmc-hero-portrait relative h-full w-full max-w-[660px]">
              <Image
                src="/images/2026_05_image-1-3-1-1.png"
                alt="Kala Media Creative Hero"
                fill
                priority
                className="object-contain object-top opacity-95"
              />
            </div>
          </div>

          {/* Content Overlay */}
          <div className="relative z-10 mx-auto flex min-h-[calc(680px-6rem)] max-w-[1440px] flex-col justify-between gap-10 px-5 pb-10 pt-10 md:h-full md:min-h-0 md:gap-0 md:px-10 md:pb-12 md:pt-8">
            {/* Upper-left vertical social icons (positioned high ~y=200px) */}
            <div className="kmc-hero-in-delay-1 hidden md:flex md:flex-col md:gap-2.5 md:pt-8">
              <a
                href={s.social_instagram || "https://www.instagram.com/kalamedia.creative/"}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="kmc-social-hover flex h-12 w-12 items-center justify-center rounded-full bg-[#998058] text-white hover:bg-[#b89c6f]"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={s.social_x || "#"}
                aria-label="X-twitter"
                className="kmc-social-hover flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 backdrop-blur-md hover:border-[#998058]"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href={s.social_threads || "#"}
                aria-label="Threads"
                className="kmc-social-hover flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 backdrop-blur-md hover:border-[#998058]"
              >
                <ThreadsIcon className="h-4 w-4" />
              </a>
            </div>

            {/* Center Diagonal Staggered Headline (normal flow on mobile, absolute on md+) */}
            <div className="kmc-hero-in pointer-events-none pt-16 text-center md:absolute md:inset-x-0 md:top-[22%] md:z-0 md:pt-0">
              <h1 className="font-hero text-[clamp(3rem,8.4vw,7.8rem)] font-medium leading-[1.0] tracking-tight text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.65)]">
                <span className="block md:-translate-x-[15%]">Built To</span>
                <span className="block md:translate-x-[17%] md:pt-4">Be Seen</span>
              </h1>
            </div>

            {/* Bottom Split: Left (subtext + pill CTA) | Right (trust bar + left-aligned desc) */}
            <div className="kmc-hero-in-delay-2 relative z-10 grid items-end gap-6 md:grid-cols-12">
              {/* Left */}
              <div className="space-y-4 md:col-span-5">
                <p className="max-w-sm text-sm leading-relaxed text-[#ADADAD] md:text-[15px]">
                  {s.hero_subheadline ||
                    "Bikin bisnismu naik kelas. Eksekusi pro, harga temen, bisa sambil ngopi."}
                </p>

                <a
                  href={s.hero_cta_url || "https://wa.me/628881124215"}
                  target="_blank"
                  rel="noreferrer"
                  className="kmc-pill-cta"
                >
                  <span className="kmc-pill-cta-icon">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                  <span className="kmc-pill-cta-label">{s.hero_cta_text || "Tanya Dulu Aja"}</span>
                </a>
              </div>

              <div className="hidden md:col-span-3 md:block" />

              {/* Right: Guardo, USM, PPM + '+' + 2-line label + left-aligned description */}
              <div className="space-y-3 md:col-span-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    <Image
                      src="/images/2026_05_guardo-client_square.jpg"
                      alt="Guardo"
                      width={42}
                      height={42}
                      className="h-10 w-10 rounded-full border-2 border-[#03040C] object-cover"
                    />
                    <Image
                      src="/images/2026_05_usm-client_square.jpg"
                      alt="USM"
                      width={42}
                      height={42}
                      className="h-10 w-10 rounded-full border-2 border-[#03040C] object-cover"
                    />
                    <Image
                      src="/images/2026_05_ppm-client_square.jpg"
                      alt="PPM"
                      width={42}
                      height={42}
                      className="h-10 w-10 rounded-full border-2 border-[#03040C] object-cover"
                    />
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#03040C] bg-[#998058] text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="font-ui text-sm font-medium leading-tight text-white">
                    <span className="block">Dipercaya 100+</span>
                    <span className="block text-[#ADADAD]">Brand</span>
                  </p>
                </div>

                <p className="max-w-xs text-left text-sm leading-relaxed text-[#ADADAD]">
                  {s.hero_description ||
                    "Kami bantu meracik strategi impactful storytelling biar audiens penasaran."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLIENT LOGOS — Single horizontal row: stacked label+title left, 9 large BW logos marquee right */}
        <section id="klien" className="overflow-hidden border-y border-white/10 bg-[#03040C] py-12 md:py-16">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-8 px-5 md:flex-row md:items-center md:gap-12 md:px-10">
            {/* Left stacked column */}
            <div className="shrink-0 md:w-[220px]">
              <span className="kmc-eyebrow">{s.clients_label || "Klien Kita"}</span>
              <h2 className="mt-3 font-ui text-[24px] font-normal leading-snug text-white">
                {s.clients_headline || "Brand yang Udah Naik Kelas"}
              </h2>
            </div>

            {/* Right marquee showing only the 9 transparent monochrome *_client_bw.png logos at 234x117 */}
            <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="animate-kmc-marquee items-center">
                {(() => {
                  const bwClients = clients.filter((c) => c.style !== "square");
                  return [...bwClients, ...bwClients].map((client, idx) => (
                    <div
                      key={`${client.id}-${idx}`}
                      className="flex h-[117px] w-[234px] shrink-0 items-center justify-center px-4"
                    >
                      <Image
                        src={client.logo_url}
                        alt={client.name}
                        width={234}
                        height={117}
                        className="h-[117px] w-[234px] object-contain opacity-85 brightness-0 invert transition hover:opacity-100"
                      />
                    </div>
                  ));
                })()}
              </div>
            </div>
          </div>
        </section>

        {/* C. KENALAN YUK — 3-Column Layout with B&W Laptop Workspace photo in CENTER */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-[1360px] px-5 md:px-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Eyebrow + Headline + 2 stacked pillar cards */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-4">
                <div>
                  <span className="kmc-eyebrow">{s.value_label || "Kenalan Yuk"}</span>
                  <h2 className="mt-4 font-ui text-3xl font-normal leading-tight text-white md:text-[40px]">
                    {s.value_headline || "Brand Beneran Dilirik & Berdampak!"}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#ADADAD] md:text-base">
                    {s.value_description ||
                      "Kami fokus pada tiga hal: visibility yang oke, pesan yang jelas, dan storytelling yang ngena."}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="kmc-card-hover rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#998058] text-white">
                        <Layers className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-ui text-lg font-medium text-white">
                          {s.value_pillar_1_title || "Strategi Pas, Gak Pake Kaku"}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#ADADAD]">
                          {s.value_pillar_1_desc || "Racikan khusus buat pasarmu. Budget? Ngobrol aja."}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="kmc-card-hover rounded-2xl border border-white/10 bg-gradient-to-br from-[#998058]/15 to-white/[0.03] p-5">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black">
                        <Users className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-ui text-lg font-medium text-white">
                          {s.value_pillar_2_title || "Tim Kreatif Jagoan."}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#ADADAD]">
                          {s.value_pillar_2_desc ||
                            "Kami pastikan setiap konten dieksekusi dengan standar tinggi, on-time, dan antiribet."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Column: B&W Laptop Workspace photo */}
              <div className="lg:col-span-4">
                <div className="relative h-full min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d17]">
                  <Image
                    src="/images/2026_05_admin-kmc.jpg"
                    alt="Kala Media Creative Workspace"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
              </div>

              {/* Right Column: 2 side-by-side counter boxes + tagline + pill CTA */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="kmc-card-hover rounded-2xl border border-white/10 bg-[#0a0b10] p-6">
                    <p className="font-ui text-4xl font-light text-white md:text-5xl">
                      <CountUpNumber
                        target={Number(s.stat_1_value || 100)}
                        suffix={s.stat_1_suffix || "+"}
                      />
                    </p>
                    <p className="mt-3 font-ui text-xs leading-snug text-[#ADADAD]">
                      {s.stat_1_label || "Konten Udah Tayang"}
                    </p>
                  </div>

                  <div className="kmc-card-hover rounded-2xl border border-[#998058]/30 bg-gradient-to-br from-[#998058]/15 to-[#0a0b10] p-6">
                    <p className="font-ui text-4xl font-light text-white md:text-5xl">
                      <CountUpNumber
                        target={Number(s.stat_2_value || 5)}
                        suffix={s.stat_2_suffix || "+"}
                      />
                    </p>
                    <p className="mt-3 font-ui text-xs leading-snug text-[#ADADAD]">
                      {s.stat_2_label || "Tim Spesialis Standby"}
                    </p>
                  </div>
                </div>

                <div className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-ui text-base leading-relaxed text-white/90 md:text-lg">
                    {s.value_cta_banner ||
                      "Saatnya bisnismu naik kelas! Kita bantu dominasi dunia digital, bikin audiens nempel, dan omzet meningkat. Bukan cuma feeds rapi!"}
                  </p>

                  <a
                    href={s.hero_cta_url || "https://wa.me/628881124215"}
                    target="_blank"
                    rel="noreferrer"
                    className="kmc-pill-cta"
                  >
                    <span className="kmc-pill-cta-icon">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    <span className="kmc-pill-cta-label">
                      {s.value_cta_button || "Gas, Mulai Sekarang!"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* D. LAYANAN KITA — Full-width 4-column vertical card row over warm light-streak bg */}
        <section id="layanan" className="relative overflow-hidden border-y border-white/10 py-20 md:py-28">
          <div className="absolute inset-0">
            <Image
              src={s.hero_bg_image || "/images/2026_05_bg-main.jpg"}
              alt=""
              fill
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#03040C]/85 via-[#03040C]/65 to-[#03040C]/90" />
          </div>

          <div className="relative mx-auto max-w-[1360px] px-5 md:px-10">
            <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="kmc-eyebrow">{s.services_label || "Layanan Kita"}</span>
                <h2 className="mt-4 font-ui text-3xl font-normal text-white md:text-[40px]">
                  {s.services_headline || "Solusi Digital Sat-Set."}
                </h2>
              </div>
              <Link href="/portfolio" className="kmc-pill-cta">
                <span className="kmc-pill-cta-icon">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span className="kmc-pill-cta-label">
                  {s.services_button || "Lihat project lainnya"}
                </span>
              </Link>
            </div>

            <div className="grid divide-y divide-white/15 overflow-hidden rounded-3xl border border-white/15 bg-black/30 backdrop-blur-md md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
              {services.map((item, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length] || Sparkles;
                return (
                  <div
                    key={item.id}
                    className="kmc-service-card flex flex-col justify-between p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-8 w-8 stroke-[1.5] text-white/85" />
                        <span className="font-ui text-xs font-medium tracking-widest text-[#998058]">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="mt-10 font-ui text-xl font-normal leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#ADADAD]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* E. KENAPA HARUS KITA — Full-width horizontal accordion rows */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-[1360px] px-5 md:px-10">
            <div className="mb-12 text-center">
              <span className="kmc-eyebrow">{s.why_label || "Kenapa Harus Kita?"}</span>
              <h2 className="mt-4 font-ui text-3xl font-normal text-white md:text-[40px]">
                {s.why_headline || "Strategi Pakai Data, Hasilnya Nyata"}
              </h2>
            </div>

            <WhyUsAccordion items={whyUs} />
          </div>
        </section>

        {/* F. PORTOFOLIO — Filter pill tabs + clean 3-column image grid */}
        <section id="portfolio" className="border-t border-white/10 bg-black/30 py-20 md:py-28">
          <div className="mx-auto max-w-[1360px] px-5 md:px-10">
            <div className="mb-10 text-center">
              <span className="kmc-eyebrow">{s.portfolio_label || "Hasil Kerja Kita"}</span>
              <h2 className="mt-4 font-ui text-3xl font-normal text-white md:text-[40px]">
                {s.portfolio_headline || "Jejak Langkah Kreatif"}
              </h2>
            </div>

            <PortfolioFilterGrid items={portfolios} />
          </div>
        </section>

        {/* G. MARQUEE — Large light Red Hat Display text with gold asterisk separator */}
        <section className="relative overflow-hidden border-y border-white/10 py-8">
          <div className="absolute inset-0 bg-gradient-to-r from-[#998058]/10 via-[#03040C] to-[#998058]/10" />
          <div className="relative animate-kmc-marquee items-center">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div
                key={idx}
                className="flex shrink-0 items-center gap-10 px-5 font-ui text-3xl font-light tracking-wide text-white/80 md:text-5xl"
              >
                <span>{item}</span>
                <span className="text-[#998058]">*</span>
              </div>
            ))}
          </div>
        </section>

        {/* H. PILIHAN PAKET — Single card container with tabs top-right & bottom inset price bar */}
        <section id="pricing" className="py-20 md:py-28">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <div className="mb-12 text-center">
              <span className="kmc-eyebrow">{s.pricing_label || "Pilihan Paket"}</span>
              <h2 className="mt-4 font-ui text-3xl font-normal text-white md:text-[40px]">
                {s.pricing_headline || "Paket Fleksibel, Hasil Maksimal!"}
              </h2>
            </div>

            <PricingTabs
              mainPackages={mainPackages}
              addonPackages={addonPackages}
              addonHeadline={s.pricing_addon_headline || "Butuh Tambahan Amunisi?"}
            />
          </div>
        </section>

        {/* INSTAGRAM FEED — Full-width header bar + 3x2 vertical 3:4 grid + centered buttons */}
        <section className="border-t border-white/10 bg-black/30 py-20 md:py-24">
          <div className="mx-auto max-w-[1160px] px-5 md:px-10">
            <div className="mb-10 text-center">
              <span className="kmc-eyebrow">{s.ig_label || "Intip Feed Kami"}</span>
              <h2 className="mt-4 font-ui text-3xl font-normal text-white md:text-[40px]">
                {s.ig_headline || "Gas, kepoin Instagram kami yuk!"}
              </h2>
            </div>

            {/* Full-width IG Profile Bar */}
            <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <Image
                src={s.ig_avatar || "/images/sb-instagram-feed-images_kalamedia.creative.webp"}
                alt={s.ig_handle || "kalamedia.creative"}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border border-[#998058]/40 object-cover"
              />
              <div className="flex-1">
                <p className="font-ui text-sm font-semibold text-white">
                  @{s.ig_handle || "kalamedia.creative"}
                </p>
                <p className="mt-0.5 text-xs text-[#ADADAD]">
                  {s.ig_bio || "No Bot, Just Real Strategy. Solusi Sosmed, Visual, Video & 3D Layout."}
                </p>
              </div>
            </div>

            {/* 3x2 vertical portrait grid */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {igPosts.map((ig) => (
                <a
                  key={ig.id}
                  href={ig.post_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-[#0b0d17]"
                >
                  <Image
                    src={ig.image_url || "/images/2026_09_Portofolio-slide-1-post-2.jpg"}
                    alt={ig.caption}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                    <p className="line-clamp-3 text-xs leading-snug text-white">{ig.caption}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={s.social_instagram || "https://www.instagram.com/kalamedia.creative/"}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 bg-white/[0.06] px-5 py-2.5 font-ui text-xs font-medium text-white transition hover:bg-white/10"
              >
                Load More
              </a>
              <a
                href={s.social_instagram || "https://www.instagram.com/kalamedia.creative/"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#408bd1] px-5 py-2.5 font-ui text-xs font-semibold text-white transition hover:bg-[#3579b8]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Follow Yuk!</span>
              </a>
            </div>
          </div>
        </section>

        {/* I. TESTIMONI — Warm bg, open horizontal row with reviewer avatar + 2 square counters */}
        <section className="relative overflow-hidden border-y border-white/10 py-20 md:py-28">
          <div className="absolute inset-0">
            <Image
              src={s.hero_bg_image || "/images/2026_05_bg-main.jpg"}
              alt=""
              fill
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#03040C]/80 via-[#03040C]/65 to-[#03040C]/85" />
          </div>

          <div className="relative mx-auto max-w-[1360px] px-5 md:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-2">
                <span className="kmc-eyebrow">{s.testimonial_label || "Testimoni"}</span>
              </div>

              <div className="space-y-10 lg:col-span-10">
                <h2 className="font-ui text-3xl font-normal leading-tight text-white md:text-[38px] lg:whitespace-nowrap">
                  {s.testimonial_headline || "Bukan Cuma Kata Kami, Mereka Sudah Buktikan!"}
                </h2>

                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Avatar + Quote (open layout, no card box) */}
                  {primaryTestimonial && (
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start lg:col-span-7">
                      <Image
                        src="/images/2026_05_profile_1.jpg"
                        alt="Client Avatar"
                        width={64}
                        height={64}
                        className="h-16 w-16 shrink-0 rounded-full border-2 border-[#998058]/60 object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-ui text-sm font-medium text-white">
                            {primaryTestimonial.rating}
                          </span>
                          <div className="flex items-center gap-0.5 text-[#998058]">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star key={n} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <blockquote className="mt-3 text-base leading-relaxed text-white/90">
                          &ldquo;{primaryTestimonial.quote}&rdquo;
                        </blockquote>
                      </div>
                    </div>
                  )}

                  {/* 2 Side-by-side square counter cards */}
                  <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                    <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#000000]/80 p-6">
                      <p className="font-ui text-4xl font-light text-white md:text-5xl">
                        <CountUpNumber
                          target={Number(s.stat_3_value || 98)}
                          suffix={s.stat_3_suffix || "%"}
                        />
                      </p>
                      <p className="mt-4 font-ui text-xs text-[#ADADAD]">
                        {s.stat_3_label || "Klien Pasti Puas"}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md">
                      <p className="font-ui text-4xl font-light text-white md:text-5xl">
                        <CountUpNumber
                          target={Number(s.stat_4_value || 100)}
                          suffix={s.stat_4_suffix || "+"}
                        />
                      </p>
                      <p className="mt-4 font-ui text-xs text-[#ADADAD]">
                        {s.stat_4_label || "Proyek Beres"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* J. BLOG — Red Hat Display titles + solid gold pill button Learn more */}
        <section id="blog" className="py-20 md:py-28">
          <div className="mx-auto max-w-[1360px] px-5 md:px-10">
            <div className="mb-12 text-center">
              <span className="kmc-eyebrow">{s.blog_label || "Bagi-Bagi Ilmu"}</span>
              <h2 className="mt-4 font-ui text-3xl font-normal text-white md:text-[40px]">
                {s.blog_headline || "Kepoin Strategi Digital Terupdate Kami"}
              </h2>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="kmc-card-hover group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0b10]"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative aspect-[16/10] overflow-hidden bg-[#0b0d17]"
                  >
                    <Image
                      src={post.cover_image || "/images/2026_06_artikel_1.jpg"}
                      alt={post.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 font-body text-xs text-[#998058]">
                      <span>{post.author}</span>
                      <span className="text-white/30">•</span>
                      <span className="text-[#ADADAD]">{post.published_at || "June 7, 2026"}</span>
                    </div>
                    <h3 className="mt-3 font-ui text-xl font-normal leading-snug text-white transition group-hover:text-[#b89c6f]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-3 flex-1 line-clamp-3 font-body text-sm leading-relaxed text-[#ADADAD]">
                      {post.excerpt}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-block rounded-full bg-[#998058] px-[30px] py-[13px] font-body text-[15px] font-normal text-white transition hover:bg-[#b89c6f]"
                      >
                        Learn more
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer settings={s} />
    </div>
  );
}
