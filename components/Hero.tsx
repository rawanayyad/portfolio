import Image from "next/image";
import { contact, me, words, type Lang } from "@/lib/data";

function Window({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="window">
      <Image src={src} alt={alt} width={1440} height={900} sizes="440px" priority />
    </div>
  );
}

// While you scroll, the hero stays in its place, the small window turns
// around and the two windows change sides. See "Hero motion" in globals.css
export default function Hero({ lang }: { lang: Lang }) {
  return (
    <div className="hero-track">
      <section className="hero">
        <div>
          <p className="role">{me.role[lang]}</p>
          <h1>
            {me.title[lang]} <span>{me.titleOnColor[lang]}</span>
          </h1>
          <p className="intro">{me.intro[lang]}</p>
          <div className="buttons">
            <a href="#work" className="button">
              {words.seeWork[lang]}
            </a>
            {contact.cv ? (
              <a href={contact.cv} download className="button outline">
                {words.cv[lang]}
              </a>
            ) : (
              <a href={contact.github} className="button outline">
                {words.github[lang]}
              </a>
            )}
          </div>
        </div>
        <div className="windows">
          <div className="big">
            <Window src="/projects/safqa-store.jpg" alt="Safqa, a store for food businesses" />
          </div>
          <div className="small">
            <Window src="/projects/pcsrd.jpg" alt="Palestinian Crescent for Development website" />
            <div className="back">
              <Window src="/projects/learnhub.jpg" alt="LearnHub, a courses website" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
