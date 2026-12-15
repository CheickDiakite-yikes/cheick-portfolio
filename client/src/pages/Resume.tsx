import { Link } from "wouter";
import { SoulnestsFeature } from "./projects/SoulnestsFeature";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";

const skills = {
  "Languages & Platforms": [
    "React",
    "TypeScript",
    "Python",
    "SQL (PostgreSQL)",
    "Object Storage",
    "Google Cloud Platform",
    "Vertex AI",
  ],
  "AI / ML": [
    "OpenAI",
    "Gemini",
    "DeepSeek",
    "Claude",
    "OpenRouter",
    "Llama",
    "RAG",
    "Orchestrator Architectures",
    "Prompt Engineering",
  ],
  Business: [
    "Financial Modeling",
    "LBOs",
    "M&A",
    "DCFs",
    "B2B GTM",
    "Fundraising",
    "Investor Relations",
    "Investment Banking",
    "Private Equity",
  ],
};

const experience = [
  {
    company: "Bain & Company",
    title: "Expert Senior Associate Consultant · Tech Insights Group",
    location: "Boston, MA",
    date: "Jun 2026 – Present",
    technical: true,
    advisory: true,
    points: [
      "I assess a company’s AI plans, data architecture and engineering capabilities for private equity firms considering an investment.",
      "I build prototypes to test how easily a competitor could use AI to recreate the company’s software.",
      "I’ve also built two internal AI tools to help consultants share workflows and draft diligence reports from deal documents.",
    ],
  },
  {
    technical: true,
    company: "Google Gemini Early Access",
    title: "Trusted Tester",
    location: "Remote",
    date: "Dec 2025 – Present",
    points: ["I build tests to compare answer quality, speed and reliability across Gemini releases."],
  },
  {
    technical: true,
    company: "DiDi Inc.",
    title: "Founder & Lead AI Engineer · Techstars",
    location: "Boston, MA",
    date: "May 2024 – Dec 2025",
    points: [
      "I built software that turned deal documents into investment memos, cutting the time to a first draft by 70–90%.",
      "I interviewed more than 110 investors and analysts and turned pilots into paid design partnerships with 15 investment firms.",
    ],
  },
  {
    company: "Siguler Guff & Company",
    title: "Private Equity Associate",
    location: "Boston, MA",
    date: "Oct 2023 – Apr 2024",
    advisory: true,
    points: [
      "I led commercial and technology due diligence on co-investments, interviewed management teams and stress-tested more than 50 company models.",
      "I pitched at least a dozen opportunities to the investment committee for a $7.5 billion fund and built a tool to draft investment summaries as new deals arrived.",
    ],
    transactions: [
      "$20 million investment in a building products company.",
      "$15 million investment in an elevator services company.",
    ],
  },
  {
    company: "SVB Securities",
    title: "Technology Investment Banking Analyst",
    location: "Boston, MA",
    date: "Sep 2021 – Aug 2023",
    advisory: true,
    points: [
      "I worked with executives selling their companies, preparing board presentations and answering buyers’ questions about retention, growth and margins.",
      "I supported more than 25 sell-side pitches.",
    ],
    transactions: [
      "$8 billion infrastructure software transaction.",
      "$600 million facilities management software transaction.",
    ],
  },
  {
    company: "Morgan Stanley",
    title: "Wealth Management Analyst",
    location: "Boston, MA",
    date: "Jun 2020 – Sep 2021",
    advisory: true,
    points: ["I analyzed public securities and reviewed client portfolios with financial advisors."],
  },
];

const sideSections = {
  projects: [
    {
      title: "Soulnests & Shelf2Skillet",
      date: "Nov 2024 – Present",
      detail: <>Soulnests reached over 11,000 people with guided journaling, voice conversations and meditation. <SoulnestsFeature brief /> Shelf2Skillet turns fridge photos into recipes and walks you through cooking them.</>,
    },
    {
      title: "Chasing Green (Stock Investing & Trading Book)",
      date: "Dec 2020 – Feb 2021",
      detail: "Authored and published a beginner learning guide on investing and trading as a self-directed senior project.",
    },
  ],
  education: [
    "Bentley University, Waltham, MA",
    "B.S. Economics-Finance, Minor in Computer Science",
    "GPA: 3.8",
  ],
  awards: [
    "Won Google DeepMind’s 2025 Nano Banana Hackathon with Kumayiri, a tool for telling stories through comics.",
    "Passed the FINRA Series 7 and 79 and NASAA Series 66 exams.",
  ],
  athletics: ["Bentley University Varsity Football Team (DII Running Back), Aug 2017 - May 2020"],
};

function Roles({ jobs }: { jobs: typeof experience }) {
  return (
    <div className="index-list">
      {jobs.map(job => (
        <details className="fold" key={job.company}>
          <summary>
            <span>
              <span className="caption">{job.date}</span>
              <strong>{job.company}</strong>
              <span>{job.title}</span>
            </span>
            <ChevronDown size={21} strokeWidth={1.4} />
          </summary>
          <div className="record">
            <p className="caption">{job.location}</p>
            <ul>{job.points.map(text => <li key={text}>{text}</li>)}</ul>
            {job.transactions && (
              <>
                <h3>Selected transactions</h3>
                <ul>{job.transactions.map(t => <li key={t}>{t}</li>)}</ul>
              </>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export function Technologist() {
  return (
    <>
      <details className="fold">
        <summary>Forward Deployed Engineering (FDE) <ChevronDown /></summary>
        <div className="record">
          <p>At DiDi, I worked directly with investment teams on a question I knew from my own time in private equity. How do you turn a roomful of deal documents into a memo an investment committee can use?</p>
          <p>I interviewed over 110 investors and analysts, then built software that drafted those memos from deal documents. Fifteen investment firms became paid design partners. The time to a first draft fell by 70–90%.</p>
          <Link href="/projects?category=finance" className="text-link">Explore the tools <ArrowRight /></Link>
        </div>
      </details>
      <Roles jobs={experience.filter(job => job.technical)} />
      <details className="fold">
        <summary>Independent projects <ChevronDown /></summary>
        <div className="record">
          <ul>
            <li>I built Soulnests so people can talk through what’s on their mind, keep a journal and meditate. <SoulnestsFeature /></li>
            <li>I made Shelf2Skillet so you can take a photo of your fridge and talk through a recipe while your hands are busy.</li>
            <li>I built Kumayiri to keep characters recognizable from one comic panel to the next. It won Google DeepMind’s Nano Banana Hackathon.</li>
            <li>I built ZeeMe so you can switch between typing and talking without having to repeat yourself.</li>
          </ul>
        </div>
      </details>
      <div className="actions">
        <Link href="/projects" className="text-link">All projects <ArrowRight /></Link>
        <Link href="/resume" className="text-link">Full résumé <ArrowRight /></Link>
        <Link href="/contact" className="text-link">Get in touch <ArrowRight /></Link>
      </div>
    </>
  );
}

export function Investor() {
  return (
    <>
      <Roles jobs={experience.filter(job => job.advisory)} />
      <div className="actions">
        <Link href="/projects?category=finance" className="text-link">Tools I built for investors <ArrowRight /></Link>
        <Link href="/resume" className="text-link">Full résumé <ArrowRight /></Link>
      </div>
    </>
  );
}

export default function Resume() {
  return (
    <>
      <Roles jobs={experience} />
      <details className="fold">
        <summary>Skills <ChevronDown /></summary>
        {Object.entries(skills).map(([group, items]) =>
          <div className="record" key={group}><h3>{group}</h3><p>{items.join(" · ")}</p></div>
        )}
      </details>
      <details className="fold">
        <summary>Education &amp; awards <ChevronDown /></summary>
        <div className="record">
          <p>{sideSections.education.join(" · ")}</p>
          <ul>{[...sideSections.athletics, ...sideSections.awards].map(s => <li key={s}>{s}</li>)}</ul>
        </div>
      </details>
      <details className="fold">
        <summary>Independent work <ChevronDown /></summary>
        {sideSections.projects.map(p => <div key={p.title} className="record"><h3>{p.title}</h3><p>{p.date}</p><p>{p.detail}</p></div>)}
      </details>
      <div className="actions">
        <a href="mailto:contact@cheickdiakite.com?subject=Resume%20Request" className="text-link">Request a PDF <ArrowUpRight /></a>
        <Link href="/contact" className="text-link">Contact me <ArrowRight /></Link>
      </div>
    </>
  );
}
