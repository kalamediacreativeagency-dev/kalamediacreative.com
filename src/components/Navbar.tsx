"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";

interface NavbarProps {
  settings: Record<string, string>;
}

const MENU_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/pricing", label: "Pricing" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/faqs", label: "FAQ's" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/admin", label: "CMS Admin" },
];

export default function Navbar({ settings }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("kmc-theme");
    const initial = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on Escape key & lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("kmc-theme", next);
    document.documentElement.setAttribute("data-theme", next);
  }

  const logo = settings.header_logo || "/images/2026_05_main-navbar_logo-kmc-login_1.webp";
  const ctaText = settings.header_cta_text || "Ngobrol Yuk!";
  const ctaUrl = settings.header_cta_url || "https://wa.me/628881124215";
  const tagline = settings.header_tagline || "Partner Scale-Up Bisnismu";

  return (
    <>
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "top-4 px-4" : "top-0 px-0"
        }`}
      >
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#998058] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>

        <div
          className={`kmc-navbar-inner mx-auto flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "kmc-navbar-floating h-16 max-w-[920px] rounded-full border border-white/15 bg-[#0a0b12]/80 px-4 shadow-[0_14px_45px_-12px_rgba(0,0,0,0.65),0_0_0_1px_rgba(153,128,88,0.18)] backdrop-blur-xl md:px-6"
              : "h-24 max-w-[1440px] rounded-none border border-transparent bg-transparent px-5 md:px-10"
          }`}
        >
          {/* Left: Logo */}
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src={logo}
              alt="Kala Media Creative"
              width={165}
              height={46}
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? "h-8" : "h-10"
              }`}
              priority
            />
          </Link>

          {/* Center: Tagline (Red Hat Display 24px weight 400, italic Scale-Up) */}
          <p
            className={`hidden font-ui font-normal tracking-wide text-white/90 transition-all duration-300 lg:block ${
              scrolled ? "text-sm" : "text-xl xl:text-[24px]"
            }`}
          >
            {tagline.includes("Scale-Up") ? (
              <>
                {tagline.split("Scale-Up")[0]}
                <em className="italic">Scale-Up</em>
                {tagline.split("Scale-Up")[1]}
              </>
            ) : (
              tagline
            )}
          </p>

          {/* Right: Pill CTA (gold circle horizontal arrow LEFT, NO underline) + Circular hamburger */}
          <div className="flex items-center gap-2.5 md:gap-3">
            <a
              href={ctaUrl}
              target="_blank"
              rel="noreferrer"
              className={`kmc-pill-cta kmc-header-cta ${scrolled ? "!py-1 !pl-1 !pr-4 !text-xs" : ""}`}
            >
              <span className={`kmc-pill-cta-icon ${scrolled ? "!h-8 !w-8" : ""}`}>
                <ArrowRight className="h-4 w-4" />
              </span>
              <span>{ctaText}</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={`flex items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-md transition hover:border-[#998058] hover:text-[#998058] ${
                scrolled ? "h-10 w-10" : "h-12 w-12"
              }`}
            >
              <Menu className={scrolled ? "h-4 w-4" : "h-5 w-5"} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over navigation drawer (click outside or press Esc to close) */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="flex h-full w-full max-w-sm flex-col justify-between border-l border-white/10 bg-[#05060e] p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <Image
                  src={logo}
                  alt="Kala Media Creative"
                  width={140}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-[#998058] hover:text-[#998058]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-12 flex flex-col gap-2">
                {MENU_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 font-ui text-xl font-normal text-white/85 transition hover:bg-white/5 hover:text-[#998058]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-4">
              {/* Light / Dark Mode Switch directly above Ngobrol Yuk */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                className="flex w-full items-center justify-between rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-ui text-sm font-medium text-white transition hover:border-[#998058]/60"
              >
                <span className="flex items-center gap-2.5">
                  {theme === "dark" ? (
                    <Moon className="h-4 w-4 text-[#998058]" />
                  ) : (
                    <Sun className="h-4 w-4 text-[#998058]" />
                  )}
                  <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
                </span>
                <span
                  className={`relative inline-flex h-6 w-11 items-center rounded-full border border-white/15 transition ${
                    theme === "light" ? "bg-[#998058]" : "bg-white/10"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                      theme === "light" ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </span>
              </button>

              <a
                href={ctaUrl}
                target="_blank"
                rel="noreferrer"
                className="kmc-pill-cta w-fit"
              >
                <span className="kmc-pill-cta-icon">
                  <ArrowRight className="h-4 w-4" />
                </span>
                <span>{ctaText}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
