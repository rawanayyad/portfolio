import { journey } from "@/lib/data";

const colors = ["a", "b", "c"];

export default function Journey() {
  return (
    <section id="journey">
      <h2>Journey</h2>
      <p className="subtitle">What I learned, and what I built with it.</p>
      <ol className="steps">
        {journey.map((step, index) => (
          <li key={step.title} className={`step color-${colors[index % 3]} ${step.status ?? ""}`}>
            <p className="date">{step.date}</p>
            <span className="number" aria-hidden>
              {index + 1}
            </span>
            <div className="step-text">
              <h3>
                {step.title} {step.status === "now" && <em>Now</em>}
              </h3>
              <p>{step.text}</p>
              {step.built && (
                <p>
                  Built: <strong>{step.built}</strong>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
