export const signInUrl = "https://console.orion.dadanadagroup.com/?service=da-remit";
export const signUpUrl = "https://console.orion.dadanadagroup.com/signup";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/personal", label: "Personal" },
  { href: "/business", label: "Business" },
  { href: "/company", label: "Company" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" }
] as const;

export const legalLinks = {
  privacy: "https://dadanada.ca/privacy-policy",
  terms: "https://dadanada.ca/terms-and-conditions",
  cookies: "https://dadanada.ca/cookie-policy"
} as const;
