"use client";

import { useEffect, useState } from "react";

export const languages = [
  { code: "en", shortLabel: "Eng", label: "English" },
  { code: "fr", shortLabel: "Fra", label: "Français" }
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

type GoogleTranslateConstructor = new (
  options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
  elementId: string
) => unknown;

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: GoogleTranslateConstructor;
      };
    };
  }
}

export function useGoogleTranslate() {
  const [language, setLanguage] = useState<LanguageCode>("en");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("daremit-language");
    if (savedLanguage === "en" || savedLanguage === "fr") {
      setLanguage(savedLanguage);
      document.documentElement.lang = savedLanguage;
    }

    const initializeGoogleTranslate = () => {
      const TranslateElement = window.google?.translate?.TranslateElement;
      const container = document.getElementById("google_translate_element");
      if (TranslateElement && container && !container.querySelector("select")) {
        new TranslateElement(
          { pageLanguage: "en", includedLanguages: "en,fr", autoDisplay: false },
          "google_translate_element"
        );
      }
    };

    window.googleTranslateElementInit = initializeGoogleTranslate;
    if (window.google?.translate?.TranslateElement) {
      initializeGoogleTranslate();
    } else if (!document.querySelector('script[data-daremit-translate="true"]')) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.dataset.daremitTranslate = "true";
      document.body.appendChild(script);
    }
  }, []);

  const selectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    window.localStorage.setItem("daremit-language", code);
    document.documentElement.lang = code;

    if (code === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
      window.location.reload();
      return;
    }

    const translateSelect = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (translateSelect) {
      translateSelect.value = code;
      translateSelect.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }

    document.cookie = `googtrans=/en/${code}; path=/; SameSite=Lax`;
    window.location.reload();
  };

  return { language, selectLanguage };
}
