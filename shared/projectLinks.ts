// Public destinations checked signed out on 2026-12-14. An omitted field
// intentionally suppresses older links from the database and project notes.
type Destinations = {
  site?: string;
  siteLabel?: string;
  repo?: string;
  appStore?: string;
  demo?: string;
};

const reviewed: Record<string, Destinations> = {
  "Bull Run! World Tour": {
    site: "https://bull-run-world-tour.cheicolate.chatgpt.site/",
    siteLabel: "Play game",
  },
  "Embassy of Mali": {
    site: "https://embassy-of-mali-preview.cheicolate.chatgpt.site/",
    siteLabel: "View preview",
  },
  Soulnests: {
    site: "https://soulnests.com/",
    appStore: "https://apps.apple.com/us/app/soulnests/id6777269884",
  },
  Shelf2Skillet: {
    site: "https://shelf2skillet.cheicolate.chatgpt.site/",
    appStore: "https://apps.apple.com/us/app/shelf2skillet/id6818807936",
  },
  Kumayiri: { repo: "comicbook-ai", demo: "KI4JJ4GJ9rA" },
  "Human Needs Index": { site: "https://human-needs-index.cheicolate.chatgpt.site/" },
  "Predi AI": {
    site: "https://predi-ai-52558666644.us-west1.run.app/",
    repo: "AI-UGC-Marketing",
    demo: "dJ6rIHUmX_w",
  },
  "ZeeMe (My AI Companion)": { repo: "my-ai-companion" },
  "Sparkie (Insparkie)": { repo: "sparkie" },
  "OFF/ANGLE": {
    site: "https://bain-tech-dd-ai-52558666644.us-west1.run.app/",
    siteLabel: "Visit OFF/ANGLE",
    demo: "0LaKNRZFqWk",
  },
  LessonCraft: { site: "https://lessies.replit.app/", repo: "AI-Lessons-k12" },
  "Simili (AI Life Simulator)": { repo: "ai-life-simulator" },
  DiDi: { repo: "AI-PE-Analyst", demo: "Ht1gH2q34j8" },
  EchoLingo: { repo: "AIESL" },
  Mosaic: {},
  AuroraTravel: { demo: "CnKO0PZFvTg" },
  TeaClass: { repo: "ell-lesson-planner", demo: "IjkxUR5oXcw" },
  LucentHire: { repo: "ai-recruiter" },
  Narra: { demo: "bEccsugZudo" },
  "Apex Capital AI": {
    site: "https://ai-terminal-52558666644.us-west1.run.app/",
    repo: "apexcapital",
    demo: "TJ6R_p8qYlw",
  },
  ADIOS: { demo: "KG2T4grYHoo" },
  Shorty: {},
  PokePals: { repo: "pokepals-ai", demo: "_8ePs8tF42Q" },
  "Marison Energy Systems": { site: "https://marisonenergy.com/" },
  "Sun-Powered Water Works": { site: "https://sunpoweredwaterworks.org/" },
  "Sunset Blooms": { demo: "vwiGAZpCTDQ" },
};

const key = (title: string) => title.toLowerCase().replace(/[^a-z0-9]/g, "");
const byTitle = new Map(Object.entries(reviewed).map(([title, value]) => [key(title), value]));

type ProjectRef = { title: string; liveUrl?: string | null; sourceUrl?: string | null };

export function projectLinks(project: ProjectRef) {
  const entry = byTitle.get(key(project.title));
  // Preserve manually entered destinations for projects outside this catalog.
  if (!entry) return {
    liveUrl: project.liveUrl ?? null,
    sourceUrl: project.sourceUrl ?? null,
    appStoreUrl: null,
    videoUrl: null,
  };
  return {
    liveUrl: entry.site ?? null,
    sourceUrl: entry.repo ? `https://github.com/CheickDiakite-yikes/${entry.repo}` : null,
    appStoreUrl: entry.appStore ?? null,
    videoUrl: entry.demo ? `https://www.youtube.com/embed/${entry.demo}` : null,
  };
}

export function projectActions(project: ProjectRef) {
  const { liveUrl, sourceUrl, appStoreUrl } = projectLinks(project);
  return [
    { label: byTitle.get(key(project.title))?.siteLabel ?? "Visit site", url: liveUrl },
    { label: "App Store", url: appStoreUrl },
    { label: "GitHub", url: sourceUrl },
  ].filter((link): link is { label: string; url: string } => Boolean(link.url));
}
