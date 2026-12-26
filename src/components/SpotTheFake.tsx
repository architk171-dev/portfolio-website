import { useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  MdBrush,
  MdCheckCircle,
  MdCheckroom,
  MdError,
  MdFitnessCenter,
  MdFlight,
  MdMemory,
  MdRestaurant,
  MdShowChart,
  MdSpa,
  MdSportsEsports,
  MdVerified,
  MdWarning,
} from "react-icons/md";
import "./styles/SpotTheFake.css";

// "Spot the fake creator": a demo of NoCap Verify's trust scoring.
// Profiles are fictional. Scores use the Trust Score rules from the NoCap Verify
// PRD (v2.0): base 70, adjusted for engagement, follower/following ratio,
// followers per post, verified status and content volume.

type Niche = "Fitness" | "Finance" | "Food" | "Tech" | "Lifestyle" | "Travel" | "Beauty" | "Gaming" | "Fashion";

type Profile = {
  name: string;
  niche: Niche;
  followers: number;
  following: number;
  posts: number;
  engagement: number; // % of followers who like or comment on an average post
  verified?: boolean;
};

const NICHE: Record<Niche, { icon: IconType; hue: number }> = {
  Fitness: { icon: MdFitnessCenter, hue: 12 },
  Finance: { icon: MdShowChart, hue: 150 },
  Food: { icon: MdRestaurant, hue: 38 },
  Tech: { icon: MdMemory, hue: 210 },
  Lifestyle: { icon: MdSpa, hue: 320 },
  Travel: { icon: MdFlight, hue: 190 },
  Beauty: { icon: MdBrush, hue: 340 },
  Gaming: { icon: MdSportsEsports, hue: 265 },
  Fashion: { icon: MdCheckroom, hue: 25 },
};

const rounds: { profiles: Profile[]; tip: string }[] = [
  {
    tip: "Check engagement and the post grid.",
    profiles: [
      { name: "Creator A", niche: "Fitness", followers: 420000, following: 4800, posts: 4, engagement: 12 },
      { name: "Creator B", niche: "Finance", followers: 380000, following: 610, posts: 640, engagement: 2.9, verified: true },
      { name: "Creator C", niche: "Food", followers: 95000, following: 1200, posts: 310, engagement: 5.5 },
    ],
  },
  {
    tip: "Compare followers with following.",
    profiles: [
      { name: "Creator A", niche: "Tech", followers: 150000, following: 980, posts: 520, engagement: 3.4, verified: true },
      { name: "Creator B", niche: "Lifestyle", followers: 610000, following: 700000, posts: 40, engagement: 0.3 },
      { name: "Creator C", niche: "Travel", followers: 48000, following: 750, posts: 230, engagement: 6.1 },
    ],
  },
  {
    tip: "Small accounts can be fake too.",
    profiles: [
      { name: "Creator A", niche: "Beauty", followers: 210000, following: 1400, posts: 880, engagement: 1.9 },
      { name: "Creator B", niche: "Gaming", followers: 33000, following: 600, posts: 190, engagement: 4.8 },
      { name: "Creator C", niche: "Fashion", followers: 72000, following: 160000, posts: 12, engagement: 0.7 },
    ],
  },
];

type Tone = "good" | "warn" | "bad";
type Metric = "engagement" | "ratio" | "posts" | "verified";
type Flag = { tone: Tone; text: string; metric: Metric };

const healthyBand = (p: Profile): [number, number] => (p.followers < 100000 ? [3, 10] : [1, 5]);

function audit(p: Profile): { score: number; flags: Flag[] } {
  let score = 70;
  const flags: Flag[] = [];
  const e = p.engagement;
  if (p.followers < 100000) {
    if (e >= 3 && e <= 10) { score += 8; flags.push({ tone: "good", text: "Healthy engagement", metric: "engagement" }); }
    else if (e > 10) { score -= 15; flags.push({ tone: "bad", text: "Engagement too high", metric: "engagement" }); }
    else if (e < 1) { score -= 10; flags.push({ tone: "bad", text: "Engagement too low", metric: "engagement" }); }
  } else {
    if (e >= 1 && e <= 5) { score += 8; flags.push({ tone: "good", text: "Healthy engagement", metric: "engagement" }); }
    else if (e > 8) { score -= 15; flags.push({ tone: "bad", text: "Bought likes", metric: "engagement" }); }
    else if (e < 0.5) { score -= 12; flags.push({ tone: "bad", text: "Audience not watching", metric: "engagement" }); }
  }
  const ratio = p.followers / p.following;
  if (ratio < 0.5 && p.followers > 50000) { score -= 15; flags.push({ tone: "bad", text: "Follow-for-follow", metric: "ratio" }); }
  else if (ratio < 1) { score -= 10; flags.push({ tone: "bad", text: "Follows more than followers", metric: "ratio" }); }
  else if (ratio > 10) { score += 5; flags.push({ tone: "good", text: "Healthy ratio", metric: "ratio" }); }
  const perPost = p.followers / p.posts;
  if (perPost > 5000 && !p.verified) { score -= 8; flags.push({ tone: "warn", text: `${fmt(Math.round(perPost))} followers per post`, metric: "posts" }); }
  if (p.verified) { score += 10; flags.push({ tone: "good", text: "Verified", metric: "verified" }); }
  if (p.posts > 50) score += 3;
  else if (p.posts < 10 && p.followers > 10000) { score -= 8; flags.push({ tone: "bad", text: "Too few posts", metric: "posts" }); }
  return { score: Math.max(0, Math.min(100, score)), flags };
}

const verdict = (s: number) => (s >= 70 ? "Trusted" : s >= 45 ? "Caution" : "Suspicious");
const toneOf = (s: number): Tone => (s >= 70 ? "good" : s >= 45 ? "warn" : "bad");
const FLAG_ICON: Record<Tone, IconType> = { good: MdCheckCircle, warn: MdWarning, bad: MdError };

function fmt(n: number) {
  if (n >= 1000000) return `${+(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${+(n / 1000).toFixed(1)}K`;
  return String(n);
}

const Avatar = ({ niche }: { niche: Niche }) => {
  const { icon: Icon, hue } = NICHE[niche];
  return (
    <span className="stf-avatar" style={{ ["--h" as string]: hue }} aria-hidden="true">
      <Icon />
    </span>
  );
};

// 3x3 post grid: filled tiles up to the post count, empty slots after that.
const PostGrid = ({ p, flagged }: { p: Profile; flagged: boolean }) => {
  const hue = NICHE[p.niche].hue;
  const tiles = Math.min(9, p.posts);
  return (
    <div className={`stf-grid${flagged ? " is-flagged" : ""}`} aria-label={`${p.posts} posts`}>
      {Array.from({ length: 9 }, (_, i) => (
        <span
          key={i}
          className={i < tiles ? "is-post" : "is-empty"}
          style={i < tiles ? { ["--h" as string]: hue + i * 14, ["--d" as string]: `${i * 30}ms` } : undefined}
        />
      ))}
      <span className="stf-grid-label">{fmt(p.posts)} posts</span>
    </div>
  );
};

// Engagement on a 0-15% track, with the healthy band for this account size shaded.
const EngagementGauge = ({ p, flagged }: { p: Profile; flagged: boolean }) => {
  const MAX = 15;
  const [lo, hi] = healthyBand(p);
  const pos = Math.min(p.engagement, MAX) / MAX;
  return (
    <div className={`stf-meter${flagged ? " is-flagged" : ""}`}>
      <div className="stf-meter-top">
        <span>Engagement</span>
        <strong>{p.engagement}%</strong>
      </div>
      <div className="stf-track" aria-hidden="true">
        <span className="stf-band" style={{ left: `${(lo / MAX) * 100}%`, width: `${((hi - lo) / MAX) * 100}%` }} />
        <span className="stf-marker" style={{ left: `${pos * 100}%` }} />
      </div>
      <div className="stf-meter-scale" aria-hidden="true">
        <span>0%</span>
        <span className="stf-band-label" style={{ left: `${(((lo + hi) / 2) / MAX) * 100}%` }}>healthy</span>
        <span>15%</span>
      </div>
    </div>
  );
};

// Followers vs following as two bars, scaled to the larger of the two.
const RatioBars = ({ p, flagged }: { p: Profile; flagged: boolean }) => {
  const max = Math.max(p.followers, p.following);
  const over = p.following > p.followers;
  return (
    <div className={`stf-ratio${flagged ? " is-flagged" : ""}`}>
      <div className="stf-ratio-row">
        <span>Followers</span>
        <span className="stf-bar"><span style={{ width: `${Math.max(3, (p.followers / max) * 100)}%` }} /></span>
        <strong>{fmt(p.followers)}</strong>
      </div>
      <div className={`stf-ratio-row${over ? " is-over" : ""}`}>
        <span>Following</span>
        <span className="stf-bar"><span style={{ width: `${Math.max(3, (p.following / max) * 100)}%` }} /></span>
        <strong>{fmt(p.following)}</strong>
      </div>
    </div>
  );
};

const ScoreRing = ({ score }: { score: number }) => {
  const r = 26;
  const c = 2 * Math.PI * r;
  const t = toneOf(score);
  return (
    <span className={`stf-ring is-${t}`}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} className="stf-ring-bg" />
        <circle cx="32" cy="32" r={r} className="stf-ring-fg" style={{ strokeDasharray: c, ["--off" as string]: c * (1 - score / 100), ["--c" as string]: c }} />
      </svg>
      <span className="stf-ring-num">{score}</span>
    </span>
  );
};

export default function SpotTheFake() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const done = round >= rounds.length;

  const r = rounds[Math.min(round, rounds.length - 1)];
  const audits = r.profiles.map(audit);
  const fakeIdx = audits.reduce((lo, a, i) => (a.score < audits[lo].score ? i : lo), 0);

  const open = () => {
    setRound(0);
    setPick(null);
    setCorrect(0);
    dialog.current?.showModal();
  };
  const choose = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    if (i === fakeIdx) setCorrect((c) => c + 1);
  };
  const next = () => {
    setPick(null);
    setRound((n) => n + 1);
  };

  return (
    <>
      <button type="button" className="btn stf-open" onClick={open}>
        Try it: spot the fake
      </button>
      <dialog className="stf" ref={dialog} aria-labelledby="stf-title" data-no-snap onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="stf-inner">
          <header className="stf-head">
            <div>
              <p className="stf-eyebrow">NoCap Verify · Trust Score demo</p>
              <h2 id="stf-title">{done ? "Audit complete" : "Which creator bought their audience?"}</h2>
            </div>
            <button type="button" className="stf-close" onClick={() => dialog.current?.close()} aria-label="Close">
              ×
            </button>
          </header>

          {!done ? (
            <>
              <div className="stf-progress">
                <span className="stf-dots" aria-label={`Round ${round + 1} of ${rounds.length}`}>
                  {rounds.map((_, i) => (
                    <span key={i} className={i < round ? "is-done" : i === round ? "is-now" : ""} />
                  ))}
                </span>
                <span aria-live="polite">{pick === null ? r.tip : pick === fakeIdx ? "Spotted it." : "Not quite. The fake is outlined."}</span>
              </div>
              <ul className="stf-cards" key={round}>
                {r.profiles.map((p, i) => {
                  const a = audits[i];
                  const revealed = pick !== null;
                  const bad = (m: Metric) => revealed && a.flags.some((f) => f.metric === m && f.tone !== "good");
                  const cls = ["stf-card", revealed && i === fakeIdx ? "is-fake" : "", revealed && i === pick && i !== fakeIdx ? "is-wrong" : "", revealed && i !== fakeIdx ? "is-real" : ""].join(" ");
                  return (
                    <li key={p.name} style={{ ["--i" as string]: i }}>
                      <button type="button" className={cls} onClick={() => choose(i)} disabled={revealed} aria-pressed={pick === i}>
                        <span className="stf-id">
                          <Avatar niche={p.niche} />
                          <span>
                            <span className="stf-name">
                              {p.name} {p.verified && <MdVerified className="stf-tick" aria-label="verified" />}
                            </span>
                            <span className="stf-niche">{p.niche}</span>
                          </span>
                        </span>
                        <PostGrid p={p} flagged={bad("posts")} />
                        <EngagementGauge p={p} flagged={bad("engagement")} />
                        <RatioBars p={p} flagged={bad("ratio")} />
                        {revealed && (
                          <span className="stf-result">
                            <ScoreRing score={a.score} />
                            <span className="stf-result-text">
                              <span className={`stf-verdict is-${toneOf(a.score)}`}>
                                {verdict(a.score)} <small>Trust Score</small>
                              </span>
                              <span className="stf-chips">
                              {a.flags
                                .filter((f) => (i === fakeIdx ? f.tone !== "good" : true))
                                .slice(0, 3)
                                .map((f) => {
                                  const Icon = FLAG_ICON[f.tone];
                                  return (
                                    <span key={f.text} className={`stf-chip is-${f.tone}`}>
                                      <Icon aria-hidden="true" /> {f.text}
                                    </span>
                                  );
                                })}
                              </span>
                            </span>
                          </span>
                        )}
                        {!revealed && <span className="stf-pick">Pick as fake</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="stf-foot">
                <p className="stf-note">Fictional profiles. Scores use NoCap Verify's Trust Score rules.</p>
                {pick !== null && (
                  <button type="button" className="btn btn-primary" onClick={next} autoFocus>
                    {round + 1 < rounds.length ? "Next round" : "See result"}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="stf-end">
              <span className="stf-end-badges" aria-hidden="true">
                {rounds.map((_, i) => (
                  <span key={i} className={i < correct ? "is-hit" : ""}>
                    {i < correct ? <MdCheckCircle /> : <MdError />}
                  </span>
                ))}
              </span>
              <p className="stf-final">
                <span className="stf-big">{correct}/{rounds.length}</span> fakes spotted
              </p>
              <p>
                Brands make this call on screenshots every day. NoCap Verify runs the same
                audit on real creators, with every metric pulled straight from platform APIs.
              </p>
              <div className="stf-end-ctas">
                <a className="btn btn-primary" href="https://nocapverify.in/" target="_blank" rel="noopener noreferrer">
                  Try NoCap Verify <span aria-hidden="true">↗</span>
                </a>
                <button type="button" className="btn" onClick={open}>
                  Play again
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
