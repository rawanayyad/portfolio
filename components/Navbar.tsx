import LanguageSwitch from "./LanguageSwitch";
import { me, words, type Lang } from "@/lib/data";

export default function Navbar({ lang }: { lang: Lang }) {
  return (
    <header className="navbar">
      <b>{me.name[lang]}</b>
      <nav>
        <a href="#work">{words.work[lang]}</a>
        <a href="#journey">{words.journey[lang]}</a>
        <a href="#skills">{words.skills[lang]}</a>
        <LanguageSwitch lang={lang} />
        <a href="#contact" className="button">
          {words.contactMe[lang]}
        </a>
      </nav>
    </header>
  );
}
