export type RoleGroup = { title: string; points: string[] };

export type Role = {
  id: string;
  company: string;
  role: string;
  period: string;
  context: string;
  dates: string;
  meta: string;
  summary: string;
  current?: boolean;
  scope: string;
  groups: RoleGroup[];
  metrics: { value: string; label: string }[];
  tools: string[];
};

export const roles: Role[] = [
  {
    id: "corra",
    dates: '04/2025 — 07/2025',
    meta: 'Freelance Product Consultant · Growth',
    summary: "Freelance growth engagement for an early-stage brand whose landing page was losing sign-ups at each step. I diagnosed the drop-offs and redesigned the page in a single sprint.",
    company: "Corra Club",
    role: "Freelance Product Consultant",
    period: "Apr 2025 – Jul 2025",
    context: "Growth · Freelance",
    scope: "Consulting on landing-page conversion and checkout reliability.",
    groups: [
      {
        title: "Growth",
        points: [
          "Redesigned page UX, information architecture and messaging hierarchy.",
          "Protected checkout conversion by monitoring the flow for breakages and running RCAs to resolve failures fast.",
        ],
      },
    ],
    metrics: [
      { value: "4→8%", label: "first-time conversion, doubled" },
    ],
    tools: ["Google Analytics", "Figma"],
  },
  {
    id: "farmart",
    dates: '01/2025 — 06/2026',
    meta: 'Product Manager 1 · AgriTech',
    summary: "Owned the supply-chain and marketplace workflows behind a ₹2,500 Cr agri-commerce platform serving small agri-retailers, with a focus on automating high-volume operational processes.",
    company: "FarMart",
    role: "Product Manager 1",
    period: "Jan 2025 – Jun 2026",
    context: "AgriTech · ₹2,500 Cr+ revenue · Gurgaon",
    scope:
      "Owned the marketplace, supply and partner-integration roadmap, then growth, GTM and AI-led products for agri-retailers.",
    groups: [
      {
        title: "Process automation & cost efficiency",
        points: [
          "Manual entry and validation errors down 80% by shipping AI-powered deduction-report extraction ops-wide.",
          "Accounts-receivable turnaround cut to 30 minutes from 1–2 days by automating daily credit-note generation.",
          "Invoicing TAT cut to 25 minutes from 2 days by building AI-driven automation with built-in validation and tracking.",
        ],
      },
      {
        title: "Growth, GTM & AI-led products",
        points: [
          "Supplier QoQ retention lifted to 16% by shipping an in-house CRM end-to-end as an embedded FDE.",
          "Roadmap and cross-functional fixes prioritised by shipping PO-throughput funnel analytics on bottlenecks.",
          "Freed working capital by defining a ROCE and unit-economics framework mapping AP–AR cycles across the book.",
        ],
      },
    ],
    metrics: [
      { value: "55%", label: "faster dispatch via re-architected supplier workflows" },
      { value: "6K→15K", label: "DAU at 65% retention via re-engagement journeys" },
      { value: "50%", label: "of buyer KYC automated via Cashfree API" },
      { value: "10", label: "states live on app-based trade GTM" },
    ],
    tools: ["JIRA", "Figma", "SQL", "Metabase", "Cashfree API", "n8n"],
  },
  {
    id: "indmoney",
    dates: '07/2023 — 01/2025',
    meta: 'Associate Product Manager · FinTech',
    summary: "Owned onboarding, payments and AI features for a wealth-management platform, focused on the points in each journey where users hesitate and drop off.",
    company: "INDmoney",
    role: "Associate Product Manager",
    period: "Jul 2023 – Jan 2025",
    context: "FinTech · Wealth management platform · Gurgaon",
    scope:
      "Owned conversion, payments and revenue products, then post-purchase CX, self-serve and AI features.",
    groups: [
      {
        title: "Revenue growth & monetisation",
        points: [
          "Launched Mutual Fund Baskets with a unified one-tap checkout flow.",
          "Launched India's first UPI-for-mutual-funds, integrating ICICI and Razorpay rails.",
          "Launched F&O trading on the INDmoney web terminal, unlocking a new high-value derivatives segment.",
          "Redesigned the home dashboard around user lifecycle and intent.",
        ],
      },
      {
        title: "Analytics & retention",
        points: [
          "Repeat conversion up 6% by building AI Portfolio Scan with in-app Stories for personalised portfolio breakdowns.",
          "Tickets-to-transactor ratio cut to 1% by building AI-powered self-serve support that resolves queries autonomously.",
        ],
      },
    ],
    metrics: [
      { value: "+28%", label: "AOV from Mutual Fund Baskets" },
      { value: "15K+", label: "investors on Baskets in Q1" },
      { value: "84%", label: "success on India's first UPI-for-mutual-funds" },
      { value: "1.5→3.5%", label: "Day-0 activation after the home redesign" },
    ],
    tools: ["Mixpanel", "SQL", "Figma", "Razorpay", "ICICI UPI"],
  },
  {
    id: "cafe",
    dates: '07/2023 — 05/2024',
    meta: 'Co-founder · F&B',
    summary: "Co-founded and ran a bootstrapped café alongside my corporate role, with full ownership of the P&L, unit economics, pricing and growth.",
    company: "Café venture",
    role: "Co-founder",
    period: "Jul 2023 – May 2024",
    context: "F&B · Bootstrapped · Noida",
    scope: "Started and ran a bootstrapped café with full ownership of the P&L, unit economics and growth.",
    groups: [
      {
        title: "P&L & growth",
        points: [
          "Owned P&L, unit economics and growth end to end for a bootstrapped café.",
          "Ran menu engineering, bundling and pricing experiments on Petpooja POS.",
          "Drove Swiggy and Zomato tie-ups and promotions.",
          "Led an 8-member team and managed 10+ vendors.",
        ],
      },
    ],
    metrics: [
      { value: "~₹75L", label: "revenue in 10 months" },
      { value: "+12%", label: "AOV from menu and pricing experiments" },
      { value: "+25%", label: "online orders via Swiggy and Zomato" },
      { value: "+20%", label: "footfall" },
    ],
    tools: ["Petpooja POS", "Swiggy", "Zomato"],
  },
  {
    id: "freecharge",
    dates: '02/2023 — 07/2023',
    meta: 'Product Intern · FinTech',
    summary: "Worked across merchants, engineering and operations on payment integrations and incident root-cause analysis, the internship that confirmed product as my career.",
    company: "Freecharge",
    role: "Product Intern",
    period: "Feb 2023 – Jul 2023",
    context: "FinTech · Axis Bank · Gurgaon",
    scope: "Supported the product team on merchant onboarding and payment integrations.",
    groups: [
      {
        title: "Integrations & incident management",
        points: [
          "Integrated POS/EDC APIs with Pine Labs, Zomato and PayU for merchant onboarding.",
          "Ran structured RCA and coordinated engineering and ops on merchant incidents.",
        ],
      },
    ],
    metrics: [
      { value: "20%", label: "faster onboarding across 25+ merchants" },
      { value: "15%", label: "faster merchant incident resolution" },
    ],
    tools: ["REST APIs", "RCA"],
  },
  {
    id: "early",
    dates: 'BEFORE PRODUCT',
    meta: 'Marketing · Operations · ML interns',
    summary: "Internships in marketing, operations and machine learning before moving into product, each giving hands-on exposure to how a different business function runs.",
    company: "Early internships",
    role: "Marketing · Operations · ML",
    period: "Before product",
    context: "Fansee · CrepDogCrew · Coforge",
    scope: "Three internships across very different functions before choosing product.",
    groups: [
      {
        title: "What each one taught me",
        points: [
          "Fansee, Marketing Intern: customer segmentation and pricing strategy.",
          "CrepDogCrew, Operations Intern: inventory management and competitor analysis at a D2C apparel company.",
          "Coforge, Machine Learning Intern: built ML models and a resume parser with 90% accuracy.",
        ],
      },
    ],
    metrics: [],
    tools: ["Python", "ML"],
  },
];
