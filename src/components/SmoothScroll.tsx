"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Keep CMS /admin scrolling native & crisp
    if (pathname?.startsWith("/admin")) return;

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Lightweight scroll-reveal observer for [data-reveal] & section blocks
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], main section > div")
    );
    revealEls.forEach((el) => {
      if (!el.closest("section:first-of-type") && !el.hasAttribute("data-reveal-init")) {
        el.setAttribute("data-reveal-init", "1");
        el.classList.add("kmc-reveal");
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("kmc-reveal-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => {
      if (el.classList.contains("kmc-reveal")) io.observe(el);
    });

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
