import "./styles/HowIWork.css";

const principles = [
  {
    title: "Start from the funnel, not the feature",
    body: "Find where users drop off before deciding what to build.",
  },
  {
    title: "Automate the manual work first",
    body: "Repetitive ops work is where AI and workflow tooling pay off fastest.",
  },
  {
    title: "Partner instead of rebuilding",
    body: "Good integrations ship value faster than building everything in-house.",
  },
  {
    title: "Think in P&L, not just features",
    body: "Unit economics and working capital are product decisions too.",
  },
];

const HowIWork = () => {
  return (
    <section className="section how-section" id="approach" aria-labelledby="how-title">
      <div className="section-head" data-reveal>
        <p className="eyebrow">How I work</p>
        <h2 className="section-title" id="how-title">
          Principles, <em>applied in practice.</em>
        </h2>
      </div>
      <ol className="how-grid">
        {principles.map((p, i) => (
          <li className="how-card card" key={p.title} data-reveal>
            <span className="how-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{p.title}</h3>
            <p className="how-body">{p.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowIWork;
