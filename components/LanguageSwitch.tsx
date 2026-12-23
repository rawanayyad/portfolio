"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/data";

export default function LanguageSwitch({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(lang);
  const other = lang === "en" ? { lang: "ar", href: "/ar", name: "عربي" } : { lang: "en", href: "/", name: "English" };

  // If the visitor comes back with the browser's back button, put the circle back
  useEffect(() => {
    const reset = () => setActive(lang);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, [lang]);

  function change(event: React.MouseEvent<HTMLAnchorElement>) {
    // Ctrl + click still opens a new tab
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setActive(other.lang as Lang);
    // Let the circle slide first, then open the other language
    setTimeout(() => window.location.assign(other.href), 300);
  }

  // A normal link, because <html> must change with the language
  return (
    <a
      href={other.href}
      hrefLang={other.lang}
      lang={other.lang}
      aria-label={other.name}
      className={`language ${active}`}
      onClick={change}
    >
      <span className="language-circle" />
      <span className="language-en">EN</span>
      <span className="language-ar">ع</span>
    </a>
  );
}
