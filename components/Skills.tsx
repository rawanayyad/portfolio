import { skills, words, type Lang } from "@/lib/data";

function Box({ title, items, color }: { title: string; items: string[]; color: string }) {
  return (
    <div className={`skill-box color-${color}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item} dir="auto">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills({ lang }: { lang: Lang }) {
  return (
    <section id="skills">
      <h2>{words.skills[lang]}</h2>
      <p className="subtitle">{words.skillsText[lang]}</p>
      <div className="skills">
        <Box title={skills.using.title[lang]} items={skills.using[lang]} color="a" />
        <Box title={skills.university.title[lang]} items={skills.university[lang]} color="b" />
        <Box title={skills.learning.title[lang]} items={skills.learning[lang]} color="c" />
      </div>
    </section>
  );
}
