"use client";
import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".scroll-fade-up"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;
    const show = (element) => {
      element.classList.add("is-visible");
      element.removeAttribute("data-reveal-pending");
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px 0px 0px" });
    elements.forEach((element) => {
      // Never hide content already on screen or above the viewport.
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        element.setAttribute("data-reveal-pending", "true");
        observer.observe(element);
      } else show(element);
    });
    const onMotionChange = (event) => {
      if (event.matches) {
        observer.disconnect();
        elements.forEach(show);
      }
    };
    const onFocus = (event) => {
      const element = event.target.closest?.("[data-reveal-pending]");
      if (element) { show(element); observer.unobserve(element); }
    };
    reducedMotion.addEventListener("change", onMotionChange);
    document.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
      document.removeEventListener("focusin", onFocus);
      elements.forEach(show);
    };
  }, []);
  return null;
}
