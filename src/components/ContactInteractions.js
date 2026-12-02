"use client";
import { useEffect } from "react";
import { findTemplate } from "@/data/templates";
import { findIndustry } from "@/data/industries";
import { findWebsitePackage } from "@/data/websitePackages";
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
    // Only known catalog and service values may populate the inquiry.
    const query = new URLSearchParams(window.location.search);
    const selectedTemplate = findTemplate(query.get("template"));
    const selectedIndustry = findIndustry(selectedTemplate?.industrySlug || query.get("industry"));
    const selectedPackage = findWebsitePackage(query.get("package"));
    const services = new Map([["development", "Website Development"], ["management", "Website Management"], ["maintenance", "Website Maintenance"]]);
    const carePlans = new Map([["essential", "Essential Care"], ["business", "Business Care"], ["premium", "Premium Care"]]);
    const selectedCare = query.get("service") === "maintenance" ? carePlans.get(query.get("care")) : undefined;
    const selectedService = selectedTemplate || selectedIndustry || selectedPackage
      ? "Website Development"
      : services.get(query.get("service"));
    const message = selectedTemplate
      ? `I'm interested in the ${selectedTemplate.name} website style. I'd like to discuss adapting it for my business.`
      : selectedIndustry
        ? `I'm interested in a website for my business in ${selectedIndustry.name}. I'd like to discuss my requirements.`
        : selectedPackage
          ? `I'm interested in the ${selectedPackage.name} package. I'd like to discuss the scope and a project quote.`
          : selectedCare
            ? `I'm interested in the ${selectedCare} maintenance plan. I'd like to discuss my current website.`
            : selectedService === "Website Management"
              ? "I'd like to discuss a website with a content management dashboard."
              : selectedService === "Website Maintenance"
                ? "I'd like to discuss ongoing technical care for my website."
                : "";
    if (serviceInput && !serviceInput.value && selectedService) serviceInput.value = selectedService;
    if (messageInput && !messageInput.value.trim() && message) messageInput.value = message + "\n\n";
    const validName = () => nameInput.value.trim().length >= 2;
    const validEmail = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    const validService = () => serviceInput.value.trim().length >= 2;
    const validCountry = () => countryInput.value.trim().length >= 2;
    const validMessage = () => messageInput.value.trim().length >= 10;
    const update = (input, valid) => { input.classList.toggle("is-valid", valid); input.classList.toggle("is-invalid", !valid); };
    const handlers = [[nameInput, () => update(nameInput, validName())],[emailInput, () => update(emailInput, validEmail())],[serviceInput, () => update(serviceInput, validService())],[countryInput, () => update(countryInput, validCountry())],[messageInput, () => update(messageInput, validMessage())]];
    handlers.forEach(([input, handler]) => input?.addEventListener("input", handler));
    const onSubmit = (event) => {
      const values = [validName(), validEmail(), validService(), validCountry(), validMessage()];
      update(nameInput, values[0]); update(emailInput, values[1]); update(serviceInput, values[2]); update(countryInput, values[3]); update(messageInput, values[4]);
      if (values.some((value) => !value)) event.preventDefault();
    };
    form.addEventListener("submit", onSubmit);
    return () => { copyCleanups.forEach((fn) => fn()); handlers.forEach(([input, handler]) => input?.removeEventListener("input", handler)); form.removeEventListener("submit", onSubmit); };
  }, []);
  return null;
}
