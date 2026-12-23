import Image from "next/image";
import type { CSSProperties } from "react";
import { projects, words, type Lang } from "@/lib/data";

const colors = ["a", "b", "c"];

export default function Work({ lang }: { lang: Lang }) {
  return (
    <section id="work">
      <h2>{words.work[lang]}</h2>
      <p className="subtitle">{words.workText[lang]}</p>
      <ul className="projects">
        {projects.map((project, index) => (
          <li
            key={project.title.en}
            className={`card color-${colors[index % 3]}`}
            style={{ "--index": index } as CSSProperties}
          >
            <Image
              src={project.image}
              alt={project.title[lang]}
              width={1440}
              height={900}
              sizes="(min-width: 1024px) 580px, 90vw"
            />
            <div>
              <h3>{project.title[lang]}</h3>
              <p className="project-role">{project.role[lang]}</p>
              <p>{project.text[lang]}</p>
              <p className="tools" dir="ltr">{project.tools}</p>
              {project.live && (
                <a href={project.live[lang]} target="_blank" rel="noreferrer">
                  {words.open[lang]}
                  <span className="hidden"> {project.title[lang]}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
