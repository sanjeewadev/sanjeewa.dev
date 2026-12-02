"use client";
import { useEffect } from "react";
import { resolveInquiry } from "@/data/inquiries";
export default function ContactInteractions() {
  useEffect(() => {
    const copyButtons = Array.from(document.querySelectorAll("[data-copy]"));
    const copyCleanups = copyButtons.map((button) => {
      const onClick = async () => { try { await navigator.clipboard.writeText(button.dataset.copy || ""); button.classList.add("copied"); window.setTimeout(() => button.classList.remove("copied"), 2000); } catch { button.classList.remove("copied"); } };
      button.addEventListener("click", onClick); return () => button.removeEventListener("click", onClick);
    });
    const form = document.getElementById("contactForm");
    if (!form) return () => copyCleanups.forEach((fn) => fn());
    const nameInput = document.getElementById("name"), emailInput = document.getElementById("email"), serviceInput = document.getElementById("service"), countryInput = document.getElementById("country"), messageInput = document.getElementById("message");
    const { service, message } = resolveInquiry(new URLSearchParams(window.location.search));
    if (serviceInput && !serviceInput.value && service) serviceInput.value = service;
    if (messageInput && !messageInput.value.trim() && message) messageInput.value = message + "\n\n";
    const validName = () => nameInput.value.trim().length >= 2;
    const validEmail = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    const validService = () => serviceInput.value.trim().length >= 2;
    const validCountry = () => countryInput.value.trim().length >= 2;
    const validMessage = () => messageInput.value.trim().length >= 10;
    const update = (input, valid) => { input.classList.toggle("is-valid", valid); input.classList.toggle("is-invalid", !valid); input.setAttribute("aria-invalid", String(!valid)); };
    const handlers = [[nameInput, () => update(nameInput, validName())],[emailInput, () => update(emailInput, validEmail())],[serviceInput, () => update(serviceInput, validService())],[countryInput, () => update(countryInput, validCountry())],[messageInput, () => update(messageInput, validMessage())]];
    handlers.forEach(([input, handler]) => input?.addEventListener("input", handler));
    const onSubmit = (event) => {
      const values = [validName(), validEmail(), validService(), validCountry(), validMessage()];
      update(nameInput, values[0]); update(emailInput, values[1]); update(serviceInput, values[2]); update(countryInput, values[3]); update(messageInput, values[4]);
      if (values.some((value) => !value)) { event.preventDefault(); handlers[values.indexOf(false)]?.[0]?.focus(); }
    };
    const onInvalid = (event) => { if (handlers.some(([input]) => input === event.target)) update(event.target, false); };
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("submit", onSubmit);
    return () => { copyCleanups.forEach((fn) => fn()); handlers.forEach(([input, handler]) => input?.removeEventListener("input", handler)); form.removeEventListener("invalid", onInvalid, true); form.removeEventListener("submit", onSubmit); };
  }, []);
  return null;
}
