import type { Metadata } from "next";
import { me, type Lang } from "./data";

// The title in the browser tab, and what appears in Google and when the link is shared
export function pageInfo(lang: Lang): Metadata {
  return {
    title: `${me.name[lang]} | ${me.role[lang]}`,
    description: me.intro[lang],
    alternates: { languages: { en: "/", ar: "/ar" } },
  };
}
