import localFont from "next/font/local";
import type { Lang } from "@/lib/data";

const poppins = localFont({
  src: [
    { path: "../app/fonts/poppins-400.woff2", weight: "400" },
    { path: "../app/fonts/poppins-500.woff2", weight: "500" },
    { path: "../app/fonts/poppins-600.woff2", weight: "600" },
    { path: "../app/fonts/poppins-700.woff2", weight: "700" },
  ],
  variable: "--font-english",
  adjustFontFallback: false,
});

const alexandria = localFont({
  src: [
    { path: "../app/fonts/alexandria-400.woff2", weight: "400" },
    { path: "../app/fonts/alexandria-500.woff2", weight: "500" },
    { path: "../app/fonts/alexandria-600.woff2", weight: "600" },
    { path: "../app/fonts/alexandria-700.woff2", weight: "700" },
  ],
  variable: "--font-arabic",
  adjustFontFallback: false,
  preload: false,
});

type Props = { lang: Lang; children: React.ReactNode };

export default function Document({ lang, children }: Props) {
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${poppins.variable} ${alexandria.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
