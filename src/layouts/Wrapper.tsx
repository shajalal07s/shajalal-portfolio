
"use client"

import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation';
import ScrollToTop from '@/components/common/ScrollToTop';

export default function Wrapper({ children }: any) {

  const pathname = usePathname();

  // Use native browser scrolling for in-page links.
  useEffect(() => {
    const scrollToHash = (hash: string) => {
      if (!hash || hash === "#") return;
      let target: Element | null = null;

      try {
        target = document.querySelector(hash);
      } catch {
        return;
      }

      if (!target) return;

      const header = document.querySelector<HTMLElement>(
        ".main-header .header-upper"
      );
      const headerOffset = (header?.offsetHeight ?? 0) + 18;
      const top = Math.max(
        0,
        window.scrollY +
          (target as HTMLElement).getBoundingClientRect().top -
          headerOffset
      );
      window.scrollTo({ top, behavior: "smooth" });
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const element = event.target as HTMLElement | null;
      const anchor = element?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (!href.includes("#")) return;

      const [path, hash] = href.split("#");
      const isSamePage = path === "" || path === window.location.pathname;
      if (!isSamePage || !hash) return;

      let target: Element | null = null;
      try {
        target = document.querySelector(`#${CSS.escape(hash)}`);
      } catch {
        return;
      }

      if (!target) return;

      event.preventDefault();
      event.stopPropagation();
      window.dispatchEvent(new CustomEvent("pf:anchor-navigate"));
      scrollToHash(`#${CSS.escape(hash)}`);
      window.history.replaceState(null, "", `#${hash}`);
    };

    document.addEventListener("click", handleAnchorClick, true);

    const timer = window.setTimeout(() => {
      if (window.location.hash) scrollToHash(window.location.hash);
    }, 500);

    return () => {
      document.removeEventListener("click", handleAnchorClick, true);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <>
      {children}
      <ScrollToTop />
    </>
  )
}
