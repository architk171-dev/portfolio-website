import { useState } from "react";
import { DropJourney, dropshipping } from "../data/dropshipping";
import "./styles/Dropshipping.css";
import "./styles/VibeCheck.css";

// Resume-aligned summary of the dropshipping store. Metrics come from the resume.
// Photos and phase videos come from data/dropshipping.ts; its
// weekly P&L, traffic and ad-set figures are not shown because they do not
// match the resume.
const metrics = [
  { value: "₹14L", label: "revenue across 8 audited trading weeks" },
  { value: "13.5x", label: "blended ROAS on self-run Meta & Instagram ads" },
  { value: "+35%", label: "monthly sales from a data-backed ad strategy" },
  { value: "95%", label: "on-time delivery after negotiating vendors" },
];

const Phases = ({ videos }: { videos: NonNullable<DropJourney["videos"]> }) => {
  const [v, setV] = useState(Math.min(1, videos.length - 1));
  const cur = videos[v];
  return (
    <div className="ds-col-media">
      <h3 className="ds-h3">The build, phase by phase</h3>
      <video
        key={cur.src}
        className="ds-video"
        src={`${cur.src}#t=0.5`}
        controls
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={cur.title}
        onMouseEnter={(e) => window.matchMedia("(hover: hover) and (pointer: fine)").matches && e.currentTarget.play().catch(() => undefined)}
        onMouseLeave={(e) => window.matchMedia("(hover: hover) and (pointer: fine)").matches && e.currentTarget.pause()}
      />
      <div className="ds-phases" role="tablist" aria-label="Phases">
        {videos.map((x, n) => (
          <button key={x.src} type="button" role="tab" aria-selected={n === v} className={n === v ? "is-active" : undefined} onClick={() => setV(n)}>
            {x.title}
          </button>
        ))}
      </div>
      {cur.caption && <p className="ds-cap">{cur.caption}</p>}
    </div>
  );
};

export default function VibeCheck() {
  const d = dropshipping;
  const videos = d?.videos ?? [];
  const products = d?.products ?? [];
  return (
    <section className="vc-section" id="vibe-check" aria-labelledby="vc-title">
      <div className="vc-inner" data-reveal>
        <p className="vc-eyebrow">Co-founder · Jul 2026 – Present</p>
        <h2 className="vc-title" id="vc-title">
          Vibe Check, <em>an e-commerce store I ran end to end.</em>
        </h2>
        <p className="vc-body">
          A dropshipping store built as a college project. I set up the Shopify
          store, sourced vendors, ran the Meta and Google ads and handled
          fulfilment.
        </p>
        <ul className="vc-metrics">
          {metrics.map((m) => (
            <li key={m.label} className="vc-metric">
              <span className="vc-value">{m.value}</span>
              <span className="vc-label">{m.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {(videos.length > 0 || products.length > 0) && (
        <div className="vc-inner vc-media ds-block ds-media" data-reveal>
          {videos.length > 0 && <Phases videos={videos} />}
          {products.length > 0 && (
            <div className="ds-col-media">
              <h3 className="ds-h3">Hero products</h3>
              <ul className="ds-products">
                {products.map((p) => (
                  <li key={p.name}>
                    {p.image && <img src={p.image} alt={p.name} loading="lazy" />}
                    <div className="ds-prod-text">
                      <strong>{p.name}</strong>
                      <span>{p.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

    </section>
  );
}
