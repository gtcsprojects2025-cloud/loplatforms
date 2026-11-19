"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades in every .reveal / .fade-up element as it scrolls into view, on every page.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    const observeAll = () =>
      document.querySelectorAll(".reveal:not(.visible), .fade-up:not(.visible)").forEach((el) => {
        // Only hide elements that are still below the fold. Hiding anything
        // already painted would delay its paint (and LCP) until we hydrate and
        // the observer fires.
        if (!el.classList.contains("reveal-pending") && el.getBoundingClientRect().top >= window.innerHeight) {
          el.classList.add("reveal-pending");
        }
        observer.observe(el);
      });

    observeAll();

    // Catch elements rendered after the first pass (e.g. the contact form's success state).
    // Batched into an animation frame so bursts of DOM updates only trigger one scan.
    let scheduled = false;
    const mutations = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        observeAll();
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
