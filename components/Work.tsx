import Image from "next/image";
import type { CSSProperties } from "react";
import { projects } from "@/lib/data";

const colors = ["a", "b", "c"];

export default function Work() {
  return (
    <section id="work">
      <h2>Work</h2>
      <p className="subtitle">What I built, starting with the latest.</p>
      <ul className="projects">
        {projects.map((project, index) => (
          <li
            key={project.title}
            className={`card color-${colors[index % 3]}`}
            style={{ "--index": index } as CSSProperties}
          >
            {project.image ? (
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 580px, 90vw"
              />
            ) : (
              <div className="no-image">{project.title}</div>
            )}
            <div>
              <h3>{project.title}</h3>
              <p className="project-role">{project.role}</p>
              <p>{project.text}</p>
              <p className="tools">{project.tools}</p>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Open the website<span className="hidden"> of {project.title}, in a new tab</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
