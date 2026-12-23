import Contact from "./Contact";
import Document from "./Document";
import Hero from "./Hero";
import Journey from "./Journey";
import Navbar from "./Navbar";
import Skills from "./Skills";
import SocialLinks from "./SocialLinks";
import Work from "./Work";
import { words, type Lang } from "@/lib/data";

// The whole page. It is the same for the two languages, only "lang" changes.
export default function Portfolio({ lang }: { lang: Lang }) {
  return (
    <Document lang={lang}>
      <div className="container">
        <Navbar lang={lang} />
        <main>
          <Hero lang={lang} />
          <Work lang={lang} />
          <Journey lang={lang} />
          <Skills lang={lang} />
          <Contact lang={lang} />
        </main>
        <footer>
          <SocialLinks />
          <p>{words.madeBy[lang]}</p>
        </footer>
      </div>
    </Document>
  );
}
