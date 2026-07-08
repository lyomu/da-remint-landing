const fs = require("fs");
const path = require("path");

const root = process.cwd();
const source = fs.readFileSync(path.join(root, "index.html"), "utf8");

const bodyMatch = source.match(/<body[^>]*>([\s\S]*?)<\/body>/);
if (!bodyMatch) {
  throw new Error("Could not find body content in index.html");
}

const body = bodyMatch[1].replace(/<script>[\s\S]*?<\/script>\s*$/m, "").trim();

function extractBlock(input, tagName) {
  const match = input.match(new RegExp(`<${tagName}[^>]*>[\\s\\S]*?<\\/${tagName}>`));
  if (!match) {
    throw new Error(`Could not find <${tagName}> block`);
  }
  return match[0];
}

const header = extractBlock(body, "header");
const main = extractBlock(body, "main");
const footer = extractBlock(body, "footer");
const announcement = body.slice(0, body.indexOf(header)).trim();

function styleToJsx(styleValue) {
  const entries = styleValue
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [rawKey, ...rawValue] = part.split(":");
      const key = rawKey.trim().replace(/-([a-z])/g, (_, char) => char.toUpperCase());
      const value = rawValue.join(":").trim();
      return `${key}: ${JSON.stringify(value)}`;
    });

  return `style={{ ${entries.join(", ")} }}`;
}

function htmlToJsx(html) {
  return html
    .replace(/<!--([\s\S]*?)-->/g, (_, comment) => `{/*${comment}*/}`)
    .replace(/src="assets\//g, 'src="/assets/')
    .replace(/\bclass=/g, "className=")
    .replace(/\bfor=/g, "htmlFor=")
    .replace(/\bstroke-width=/g, "strokeWidth=")
    .replace(/\bstroke-linecap=/g, "strokeLinecap=")
    .replace(/\bstroke-linejoin=/g, "strokeLinejoin=")
    .replace(/\bfill-rule=/g, "fillRule=")
    .replace(/\bclip-rule=/g, "clipRule=")
    .replace(/\btabindex=/g, "tabIndex=")
    .replace(/style="([^"]*)"/g, (_, value) => styleToJsx(value))
    .replace(/<input([^>]*?)\svalue="([^"]*)"([^>]*)>/g, '<input$1 defaultValue="$2"$3>')
    .replace(
      /onclick="document\.getElementById\('cov-more'\)\.style\.display='flex';this\.style\.display='none'"/g,
      `onClick={(event) => {
                const more = document.getElementById("cov-more");
                if (more) more.style.display = "flex";
                event.currentTarget.style.display = "none";
              }}`
    );
}

function component(name, jsx, options = {}) {
  const useClient = options.client ? '"use client";\n\n' : "";
  const imports = options.imports ? `${options.imports}\n\n` : "";
  return `${useClient}${imports}export function ${name}() {
  return (
    <>
${indent(htmlToJsx(jsx), 6)}
    </>
  );
}
`;
}

function indent(text, spaces) {
  const pad = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => (line.length ? `${pad}${line}` : line))
    .join("\n");
}

fs.mkdirSync(path.join(root, "components"), { recursive: true });
fs.mkdirSync(path.join(root, "app"), { recursive: true });

fs.writeFileSync(
  path.join(root, "components", "AnnouncementBar.tsx"),
  component("AnnouncementBar", announcement)
);

fs.writeFileSync(
  path.join(root, "components", "SiteHeader.tsx"),
  component("SiteHeader", header, {
    client: true,
    imports: `import { useEffect } from "react";`,
  }).replace(
    "export function SiteHeader() {",
    `export function SiteHeader() {
  useEffect(() => {
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const navpill = document.getElementById("navpill");

    const toggleMenu = () => mobileMenu?.classList.toggle("hidden");
    const closeMenu = () => mobileMenu?.classList.add("hidden");
    const onScroll = () => {
      navpill?.classList.toggle("!shadow-[0_16px_50px_-14px_rgba(11,16,49,0.4)]", window.scrollY > 8);
    };

    menuBtn?.addEventListener("click", toggleMenu);
    mobileMenu?.querySelectorAll("a").forEach((anchor) => anchor.addEventListener("click", closeMenu));
    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => {
      menuBtn?.removeEventListener("click", toggleMenu);
      mobileMenu?.querySelectorAll("a").forEach((anchor) => anchor.removeEventListener("click", closeMenu));
      window.removeEventListener("scroll", onScroll);
    };
  }, []);`
  )
);

fs.writeFileSync(
  path.join(root, "components", "LandingContent.tsx"),
  component("LandingContent", main, { client: true })
);

fs.writeFileSync(
  path.join(root, "components", "SiteFooter.tsx"),
  component("SiteFooter", footer)
);

fs.writeFileSync(
  path.join(root, "components", "ScrollReveal.tsx"),
  `"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
`
);

fs.writeFileSync(
  path.join(root, "app", "page.tsx"),
  `import { AnnouncementBar } from "@/components/AnnouncementBar";
import { LandingContent } from "@/components/LandingContent";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <LandingContent />
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
`
);
