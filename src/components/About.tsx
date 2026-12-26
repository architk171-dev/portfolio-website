import "./styles/About.css";

const domains = [
  "Payments & checkout",
  "Funnel & conversion",
  "Marketplace & supply growth",
  "Partner / API onboarding",
  "Post-purchase CX",
  "AI-led products",
];

const About = () => {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-lead" data-reveal>
          <p className="eyebrow">About me</p>
          <h2 className="about-statement" id="about-title">
            Engineering background, <em>product by choice.</em>
          </h2>
        </div>
        <div className="about-body-col" data-reveal>
          <p className="about-body">
            As an engineering student, I interned across marketing, operations and machine learning.
          </p>
          <p className="about-body">
            Product is where those functions meet: owning a user problem end to
            end, from research to launch.
          </p>
          <ul className="chip-list about-domains" aria-label="Domains I have worked across">
            {domains.map((d) => (
              <li className="chip" key={d}>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
