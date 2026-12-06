
"use client"

import { gsap } from 'gsap';
import React, { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation';
import { animationCreate } from '@/utils/utils';
import ScrollToTop from '@/components/common/ScrollToTop';

import {
  ScrollSmoother,
  ScrollTrigger,
} from "@/plugins";
gsap.registerPlugin(ScrollSmoother, ScrollTrigger,);

export default function Wrapper({ children }: any) {

  const pathname = usePathname();

  useEffect(() => {
    // animation
    const timer = setTimeout(() => {
      animationCreate();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const smoother = ScrollSmoother.create({
      smooth: 0.85,
      effects: false,
      smoothTouch: false,
      normalizeScroll: false,
      ignoreMobileResize: true,
    });

    return () => smoother.kill();
  }, [pathname]);

  // Smoothly handle in-page anchors when ScrollSmoother is active.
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
      const smoother = ScrollSmoother.get();

      if (smoother?.scrollTo && smoother.offset) {
        const top = Math.max(
          0,
          smoother.offset(target, "top") - headerOffset
        );
        smoother.scrollTo(top, true);
      } else {
        const top =
          window.scrollY +
          (target as HTMLElement).getBoundingClientRect().top -
          headerOffset;
        window.scrollTo({ top, behavior: "smooth" });
      }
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


  // round cursor
  const cursorBallRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursorBall = cursorBallRef.current;

    if (!cursorBall) return;

    // Use quickTo so rapid mouse movement doesn't create a new tween per event.
    const moveX = gsap.quickTo(cursorBall, 'x', {
      duration: 0.22,
      ease: 'power3.out',
    });
    const moveY = gsap.quickTo(cursorBall, 'y', {
      duration: 0.22,
      ease: 'power3.out',
    });
    let cursorVisible = false;

    const handleMouseMove = (e: MouseEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);
      if (!cursorVisible) {
        cursorVisible = true;
        gsap.to(cursorBall, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      }
    };

    // Hover effects for links
    const handleMouseEnter = () => {
      cursorBall.classList.add('hovered');
      gsap.to(cursorBall, {
        duration: 0.3,
        scale: 2,
        opacity: 0,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      cursorBall.classList.remove('hovered');
      gsap.to(cursorBall, {
        duration: 0.3,
        scale: 1,
        opacity: 1,
        ease: 'power2.out',
      });
    };

    // Attach event listeners
    document.addEventListener('mousemove', handleMouseMove);
    const hoverElements = document.querySelectorAll('a');
    hoverElements.forEach((element) => {
      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
    });

    // Cleanup event listeners on unmount
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      hoverElements.forEach((element) => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);






  return (
    <>
      <div id="magic-cursor">
        <div id="ball" ref={cursorBallRef}></div>
      </div>
      {children}
      <ScrollToTop />
    </>
  )
}
