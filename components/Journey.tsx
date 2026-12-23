import { journey, words, type Lang } from "@/lib/data";

const colors = ["a", "b", "c"];

export default function Journey({ lang }: { lang: Lang }) {
  return (
    <section id="journey">
      <h2>{words.journey[lang]}</h2>
      <p className="subtitle">{words.journeyText[lang]}</p>
      <ol className="steps">
        {journey.map((step, index) => (
          <li key={step.title.en} className={`step color-${colors[index % 3]} ${step.status ?? ""}`}>
            <p className="date">{step.date[lang]}</p>
            <span className="number" aria-hidden>
              {index + 1}
            </span>
            <div className="step-text">
              <h3>
                {step.title[lang]} {step.status === "now" && <em>{words.now[lang]}</em>}
              </h3>
              <p>{step.text[lang]}</p>
              {step.built && (
                <p>
                  {words.built[lang]} <strong>{step.built[lang]}</strong>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
