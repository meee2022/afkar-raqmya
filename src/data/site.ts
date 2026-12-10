export const SITE_NAME = "كود وورلد";
export const SITE_EN = "Code World";
// As registered with MOCI (Qatar).
export const LEGAL_NAME_AR = "كود وورلد للحلول الرقمية والبرمجية ذ.م.م";
export const LEGAL_NAME_EN = "Code World for Digital and Software Solutions W.L.L.";
export const CR_NUMBER = "259466";
// No legacy domain is assumed. Set this before publishing to the official domain.
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || window.location.origin
).replace(/\/$/, "");
export const NAV = [
  { to: "/services", label: "خدماتنا" },
  { to: "/portfolio", label: "أعمالنا" },
  { to: "/packages", label: "الباقات" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
];

// Shared with scripts/seo.mjs, which prerenders it for crawlers.
export { default as SERVICES } from "./services.json";

// E-commerce licence (MOCI). Fill in once issued; it shows in the footer and policy pages.
export const E_LICENSE_NUMBER = "351647";

export const POLICY_UPDATED = "8 ديسمبر 2026";
export const POLICY_LINKS = [
  { to: "/terms", label: "الشروط والأحكام" },
  { to: "/refund-policy", label: "سياسة الاسترجاع" },
  { to: "/complaints", label: "الشكاوى وحماية المستهلك" },
  { to: "/privacy", label: "الخصوصية" },
];
