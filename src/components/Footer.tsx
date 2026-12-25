import Link from "next/link";
import Image from "next/image";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

interface FooterProps {
  settings: Record<string, string>;
}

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

export default function Footer({ settings }: FooterProps) {
  const logo = settings.header_logo || "/images/2026_05_main-navbar_logo-kmc-login_1.webp";
  const waNum = settings.whatsapp_number || "628881124215";

  return (
    <footer className="border-t border-white/10 bg-[#000000]">
      <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-16 md:px-10">
        {/* 4-column top row */}
        <div className="grid gap-10 md:grid-cols-12">
          {/* Col 1: Logo + social circles */}
          <div className="md:col-span-3">
            <Link href="/" className="inline-block">
              <Image
                src={logo}
                alt="Kala Media Creative"
                width={170}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={settings.social_instagram || "https://www.instagram.com/kalamedia.creative/"}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#998058] text-white transition hover:bg-[#b89c6f]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={settings.social_x || "#"}
                aria-label="X-twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#998058] hover:text-[#998058]"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href={settings.social_threads || "#"}
                aria-label="Threads"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#998058] hover:text-[#998058]"
              >
                <ThreadsIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Built To Be Seen tagline + desc */}
          <div className="md:col-span-5">
            <p className="font-ui text-[19.2px] font-normal text-[#998058]">
              {settings.footer_tagline || "Built To Be Seen"}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#ADADAD]">
              {settings.footer_description ||
                "Bisnismu bukan cuma eksis, tapi naik kelas! Kami eksekusi konten, iklan, dan website biar omzetmu makin kencang."}
            </p>
          </div>

          {/* Col 3: Services (Pricing, About Us with gold dots) */}
          <div className="md:col-span-2">
            <h3 className="font-ui text-[19.2px] font-normal text-[#998058]">Services</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#ADADAD]">
              <li>
                <Link href="/pricing" className="inline-flex items-center gap-2 transition hover:text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#998058]" />
                  <span>Pricing</span>
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="inline-flex items-center gap-2 transition hover:text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#998058]" />
                  <span>About Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: FAQ's, Contact Us with gold dots */}
          <div className="md:col-span-2 md:pt-8">
            <ul className="space-y-3 text-sm text-[#ADADAD]">
              <li>
                <Link href="/faqs" className="inline-flex items-center gap-2 transition hover:text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#998058]" />
                  <span>FAQ&apos;s</span>
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="inline-flex items-center gap-2 transition hover:text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#998058]" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Separate horizontal contact strip with circular icon badges */}
        <div className="mt-12 grid gap-5 border-y border-white/10 py-6 md:grid-cols-3">
          <a
            href={`https://wa.me/${waNum}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3.5 text-sm text-white/90 transition hover:text-[#b89c6f]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#998058]">
              <Phone className="h-4 w-4" />
            </span>
            <span>{settings.contact_phone || "(+62) 888-1124-21"}</span>
          </a>

          <a
            href={`mailto:${settings.contact_email || "support@kalamediacreative.com"}`}
            className="flex items-center gap-3.5 text-sm text-white/90 transition hover:text-[#b89c6f]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#998058]">
              <Mail className="h-4 w-4" />
            </span>
            <span className="break-all">
              {settings.contact_email || "support@kalamediacreative.com"}
            </span>
          </a>

          <div className="flex items-center gap-3.5 text-sm text-white/90">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#998058]">
              <MapPin className="h-4 w-4" />
            </span>
            <span>{settings.contact_address || "BSD City, tangerang Indonesia"}</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#ADADAD] sm:flex-row">
          <p>{settings.footer_copyright || "Copyright © 2026 Kala Media Creative, All rights reserved."}</p>
          <Link href="/admin" className="text-white/25 transition hover:text-[#998058]">
            CMS Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
