import SpotTheFake from "./SpotTheFake";
import "./styles/CurrentlyBuilding.css";

// Jelì facts come from the resume (VIP win, 608-respondent survey, D2C site);
// its product description comes from the live Jelì site.
// NoCap Verify comes from the PRD (v2.0, Oct 2026) and nocapverify.in. The live
// site's traffic stats are not repeated here; only product features are shown.
type Project = {
  id: string;
  name: string;
  tagline: string;
  period: string;
  role: string;
  body: string;
  facts?: { value: string; label: string }[];
  chips?: string[];
  url: string;
  cta: string;
  image: { src: string; alt: string; width: number; height: number };
  caption: string;
};

const projects: Project[] = [
  {
    id: "jeli",
    name: "Jelì",
    tagline: "your daily supplement as a jelly you squeeze.",
    period: "2026 – Present",
    role: "Co-founder, Product & Growth",
    body:
      "A D2C health-supplements brand: electrolytes, prebiotic fibre and collagen in a zero-sugar 20 g stick, no water needed. I shaped the product and GTM from a consumer survey, and built the D2C site and a sampling-led growth engine.",
    facts: [
      { value: "₹1.5L", label: "won the Masters' Union VIP pre-seed round" },
      { value: "608", label: "respondents in the consumer survey behind the product and GTM" },
    ],
    url: "https://jeli-psi.vercel.app/",
    cta: "Visit Jelì",
    image: {
      src: "/jeli/mu-wins.jpg",
      alt: "Archit at Masters' Union holding two trophies, with prize cheques for the Dropshipping Challenge and the VIP pre-seed round",
      width: 1069,
      height: 756,
    },
    caption: "At Masters' Union with both wins: the VIP pre-seed round and the Dropshipping Challenge with Vibe Check.",
  },
  {
    id: "nocap",
    name: "NoCap Verify",
    tagline: "influencer due diligence for brands and PR agencies.",
    period: "2026 – Present",
    role: "Founder",
    body:
      "Brands lose money on creators with faked screenshots and bought followers. NoCap Verify lets brands and PR agencies search creators from a campaign brief, audit them with metrics pulled straight from platform APIs, and price, compare and shortlist them before they spend. Built on Next.js, Gemini, the YouTube Data API, Apify and Supabase.",
    chips: [
      "Fake-follower audit, Trust Score 0–100",
      "Creator pricing estimates",
      "ROI and CPM projections",
      "Competitor campaign tracking",
      "Side-by-side creator compare",
      "AI campaign planner",
    ],
    url: "https://nocapverify.in/",
    cta: "Visit NoCap Verify",
    image: {
      src: "/nocap/hero.jpg",
      alt: "NoCap Verify home page: Compare Creators with AI, with buttons to plan a campaign, see competitor intel or verify a creator",
      width: 1069,
      height: 756,
    },
    caption: "nocapverify.in: from a campaign brief to a verified creator shortlist.",
  },
];

export default function CurrentlyBuilding() {
  return (
    <section className="cb-section" id="building" aria-labelledby="cb-title">
      <div className="cb-wrap">
        <header className="cb-head" data-reveal>
          <p className="cb-eyebrow">
            <span className="cb-live" aria-hidden="true" />
            Currently building
          </p>
          <h2 className="cb-heading" id="cb-title">
            Two products I'm <em>building right now.</em>
          </h2>
        </header>

        {projects.map((p, i) => (
          <article
            key={p.id}
            className={`cb-inner${i % 2 === 1 ? " cb-flip" : ""}`}
            aria-labelledby={`cb-${p.id}`}
            data-reveal
          >
            <div className="cb-text">
              <p className="cb-meta">
                {p.role} · {p.period}
              </p>
              <h3 className="cb-title" id={`cb-${p.id}`}>
                {p.name}, <em>{p.tagline}</em>
              </h3>
              <p className="cb-body">{p.body}</p>
              {p.facts && (
                <ul className="cb-facts">
                  {p.facts.map((f) => (
                    <li key={f.label}>
                      <span className="metric-value cb-value">{f.value}</span>
                      <span className="cb-label">{f.label}</span>
                    </li>
                  ))}
                </ul>
              )}
              {p.chips && (
                <ul className="cb-chips" aria-label={`${p.name} features`}>
                  {p.chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              )}
              <div className="cb-ctas">
                <a className="btn btn-primary cb-cta" href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.cta} <span aria-hidden="true">↗</span>
                </a>
                {p.id === "nocap" && <SpotTheFake />}
              </div>
            </div>
            <figure className="cb-photo">
              <img src={p.image.src} alt={p.image.alt} loading="lazy" width={p.image.width} height={p.image.height} />
              <figcaption>{p.caption}</figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}
