import { skills } from "@/lib/data";

function Box({ title, items, color }: { title: string; items: string[]; color: string }) {
  return (
    <div className={`skill-box color-${color}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p className="subtitle">This list grows with me.</p>
      <div className="skills">
        <Box title="I work with" items={skills.using} color="a" />
        <Box title="I studied at university" items={skills.university} color="b" />
        <Box title="I'm learning" items={skills.learning} color="c" />
      </div>
    </section>
  );
}
