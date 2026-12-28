"use client";

import { useEffect } from "react";

// Progressive enhancement: content stays visible if JavaScript is unavailable.
export default function Motion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("motion-enter");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });

    document.querySelectorAll(
      ".about-layout > *, .work-layout > h2, .project, " +
      ".knowledge-layout > h2, .knowledge-area, .journey-layout > h2, " +
      ".journey-entry, .studio-layout > *"
    ).forEach((element) => observer.observe(element));

    function stopMotion(event) {
      if (event.matches) observer.disconnect();
    }
    preference.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stopMotion);
    };
  }, []);

  return null;
}
