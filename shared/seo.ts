export const site = "https://cheickdiakite.com";

export const pages: Record<string, [string, string]> = {
  "/": ["Cheick Diakite | AI Engineer & Founder in Boston",
    "Cheick Diakite builds AI products and evaluates software businesses at Bain & Company. Explore his engineering projects, writing and résumé."],
  "/technologist": ["AI & Forward Deployed Engineering (FDE) | Cheick Diakite",
    "How Cheick Diakite built AI tools with investment teams, tested Gemini models and shipped voice and vision products. See projects and engineering experience."],
  "/resume": ["Cheick Diakite Résumé | AI Engineering & Product Development",
    "Boston-based AI engineer and Techstars founder. Experience at Bain & Company and DiDi, with work in Python, TypeScript, retrieval and model evaluation."],
  "/about": ["About Cheick Diakite | Boston Technologist & Founder",
    "Meet Cheick Diakite, a Boston technologist at Bain & Company. Read about his path from investing to building AI products and what he cares about."],
  "/investor": ["Private Equity & Technology Due Diligence | Cheick Diakite",
    "Cheick Diakite’s work assessing AI, software architecture and engineering teams for private equity investors, plus his background in investment banking."],
  "/projects": ["AI Projects, Apps & Demos | Cheick Diakite",
    "Explore Cheick Diakite’s AI projects, from voice assistants and investment research to Kumayiri, a Google DeepMind hackathon winner. See demos and code."],
  "/blog": ["Notes on AI, Technology & Society | Cheick Diakite",
    "Essays by Cheick Diakite on artificial intelligence, work, neuroscience, health and the future of computing."],
  "/research": ["Research Questions & Essays | Cheick Diakite",
    "Explore Cheick Diakite’s writing by question, from the neuroscience of consciousness to the intersection of AI and quantum computing."],
  "/contact": ["Contact Cheick Diakite | AI Engineering & Product",
    "Reach Cheick Diakite in Boston about AI engineering, product development or collaborations. Find his email, LinkedIn and GitHub profiles."],
  "/guestbook": ["Guestbook | Cheick Diakite",
    "Read notes from visitors and leave Cheick a postcard illustrated with the Niger River, Djenné or Boston Harbor."],
};

export function safeJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
