import { useState } from "react";
import { roles } from "../data/roles";
import { productCases } from "../data/productCases";
import { EMAIL } from "./SocialIcons";
import "./styles/District.css";

const visits = [
  { vibe: "Work", place: "Window Desk", detail: "Quiet tables · Wi-Fi · plug points", drink: "Filter coffee" },
  { vibe: "Catch up", place: "Courtyard Café", detail: "Outdoor seating · conversation-friendly", drink: "Cold brew" },
  { vibe: "Date", place: "After Hours", detail: "Low lighting · open late", drink: "Cappuccino" },
];

export default function District() {
  const [choice, choose] = useState(0);
  const [step, advance] = useState(0);
  const visit = visits[choice];
  const [tab, setTab] = useState("Discover");
  const [selectedRole, selectRole] = useState("farmart");
  const role = roles.find(item => item.id === selectedRole)!;
  const projects = productCases.filter(item => item.id !== "district");
  return <main className="district-edition">
    <header><a href="/">← Main portfolio</a><span>Archit Kumar / District edition</span></header>
    <div className="district-layout"><section className="district-intro">
      <small>Product manager · Independent portfolio</small>
      <h1>Archit, after <i>hours.</i></h1>
      <p>Pick a project, explore my work at FarMart, or try my proposal for bringing people back to District between big nights out.</p>
      <div className="district-links"><a href="/#case/district">Read the café proposal ↗</a><a href={`mailto:${EMAIL}`}>Contact Archit ↗</a></div>
    </section>
    <section className="district-phone" aria-label="Explore Archit’s portfolio">
      <div className="district-apphead"><b>district<span> / by Archit</span></b><img src="/images/archit-pixar.webp" alt="" /></div>
      <div className="district-feed" key={tab}>
      {tab === "Discover" && <><small>Tonight’s programme</small><h2>What’s on?</h2>
        <button className="district-poster" onClick={() => setTab("Cafés")}><img src="/cases/district/cover.webp" alt=""/><span>Featured proposal<strong>District × Cafés</strong>Try a weekly café visit →</span></button>
        <h3>Also on the list</h3><button className="district-row" onClick={() => setTab("Work")}>Browse project screenings <span>→</span></button>
        <button className="district-row" onClick={() => setTab("Journey")}>Behind the work <span>→</span></button></>}
      {tab === "Work" && <><small>Selected projects</small><h2>The line-up</h2>{projects.map(item => <a className="district-row" key={item.id} href={`/#case/${item.id}`}><div><small>{item.kind}</small><strong>{item.headline} {item.accent}</strong></div>↗</a>)}</>}
      {tab === "Journey" && <><small>Career programme</small><h2>Behind the work</h2><label>Choose a role<select value={selectedRole} onChange={e => selectRole(e.target.value)}>{roles.map(item => <option key={item.id} value={item.id}>{item.company}</option>)}</select></label><div className="district-ticket"><small>{role.period}</small><h3>{role.role}</h3><p>{role.scope}</p><p>{role.groups[0]?.points[0]}</p></div><a href="/#experience">Full experience ↗</a></>}
      {tab === "Cafés" && <>      <small>Gurugram · Simulated visit</small>
      <h2>{["What’s the plan?", "At your table", "Visit complete"][step]}</h2>
      {step === 0 && <div className="district-filters">{visits.map((v,i) => <button key={v.vibe} aria-pressed={choice === i} onClick={() => choose(i)}>{v.vibe}</button>)}</div>}
      <div className="district-ticket" aria-live="polite"><small>{["Café match", "Sample bill", "District Pass"][step]}</small>
        <h3>{visit.place}</h3><p>{[visit.detail, visit.drink + " · ₹180", "Your café visit has been recorded."][step]}</p>
      </div>
      <button className="district-action" onClick={() => advance((step+1)%3)}>{["Visit this café →","Simulate table payment →","Try another plan ↺"][step]}</button>
      {step === 2 && <p><strong>The pilot question</strong><br/>Would you return next week? Repeat visits are the first signal I’d measure. <a href="/#case/district">Explore the pilot ↗</a></p>}
      </>}</div>
      <nav aria-label="District portfolio">{["Discover","Work","Journey","Cafés"].map((name,i) => <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}><span aria-hidden="true">{["✦","▤","◎","♨"][i]}</span>{name}</button>)}</nav>
    </section></div>
  </main>;
}
