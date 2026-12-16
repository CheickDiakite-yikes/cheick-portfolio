import type { Project } from "@shared/schema";
import { projectLinks } from "@shared/projectLinks";

// Local project pages have stable slugs alongside database IDs.
export type WorkProject = Pick<Project, "title" | "description" | "tags" | "liveUrl" | "sourceUrl"> & {
  id: number | string;
  notes?: string;
};

const bullRun = {
  id: "bull-run-world-tour",
  title: "Bull Run! World Tour",
  description: "A bull is on your heels. Dodge a cart at the last second and the bull crashes into it. I built this 3D browser game around that split-second decision. The chase takes you through nine places, including Djenné in Mali and Kyoto in Japan.",
  tags: ["JavaScript", "Three.js", "WebGL 2", "Web Audio", "TypeScript", "Cloudflare Workers"],
  notes: `You can run solo, race three computer opponents in Arcade or invite friends to a private race. In Mini Studio, you can turn a photo into a custom runner and see how it looks from the chase camera.

I separated the chase from the graphics. The game calculates movement and collisions 60 times a second, even when the phone needs to draw fewer frames. The server can replay the same moves to verify a score before it goes on the leaderboard.`,
};

const embassy = {
  id: "embassy-of-mali",
  title: "Embassy of Mali",
  description: "I designed and built this website preview for the Embassy of Mali in Washington, D.C. Visitors can choose from six languages to find consular forms, check visa requirements and explore Mali’s history on an interactive map.",
  tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Canvas", "Web Workers"],
  notes: `I designed the forms so someone can fill one out on a phone, review their answers and print it for signature. Switching languages translates the instructions and field labels while leaving the applicant’s own words intact.

The atlas follows Mali through seven eras. As the story unfolds, routes and landmarks appear on the map. I moved the terrain drawing into a web worker so it can run while the page responds to the reader.`,
};

const humanNeedsIndex = {
  id: "human-needs-index",
  title: "Human Needs Index",
  description: "As AI changes how people earn a living, what should everyone be able to count on? The Human Needs Index explores what essentials like housing, food and care cost, and whether people can actually get them where they live.",
  tags: ["HNI", "AI and work", "Economics", "Public research", "React", "TypeScript", "Vite", "KaTeX"],
};

const shelf2Skillet = {
  id: "shelf2skillet",
  title: "Shelf2Skillet",
  description: "Take a photo of your fridge or pantry and find recipes you can cook with what you have. Shelf2Skillet walks you through each step by voice, so you can ask about substitutions or check the next step while your hands are busy.",
  tags: ["iOS", "SwiftUI", "OpenAI Responses API", "GPT-6 Luna", "Gemini 3.8 Flash Lite TTS", "Firebase", "Meal planning", "Voice assistant"],
  notes: `I use the OpenAI Responses API to turn a pantry photo into a list of ingredients. The same model suggests meals and writes the steps for the recipe you choose.

Gemini reads the directions aloud. I split each step into short phrases so the app can reuse audio when two recipes share an instruction.`,
};

export const categories = [
  { id: "games", label: "Games", titles: [bullRun.title] },
  { id: "civic", label: "Civic tech", titles: [embassy.title] },
  { id: "creative", label: "Creative", titles: ["Kumayiri", "Mosaic", "Narra", "Predi AI", "ADIOS", "Shorty", "PokePals", "Simili"] },
  { id: "research", label: "Research", titles: [humanNeedsIndex.title] },
  { id: "food", label: "Food", titles: [shelf2Skillet.title] },
  { id: "learning", label: "Learning", titles: ["LessonCraft", "EchoLingo", "TeaClass"] },
  { id: "wellness", label: "Wellness", titles: ["Soulnests", "ZeeMe"] },
  { id: "finance", label: "Investing", titles: ["DiDi", "OFF/ANGLE", "Apex Capital AI"] },
  { id: "tools", label: "Tools", titles: ["Sparkie", "LucentHire", "AuroraTravel"] },
  { id: "clients", label: "Client sites", titles: ["Marison", "Sun-Powered", "Sunset Blooms"] },
  { id: "more", label: "Other", titles: [] },
];

export function categoryOf(p: WorkProject) {
  return categories.find(c => c.titles.some(t => p.title.startsWith(t))) ?? categories[categories.length - 1];
}

const featured = [
  ["Soulnests", "Meditation and journaling · Featured by Google DeepMind"],
  [shelf2Skillet.title, "Cook with what’s in your fridge and pantry"],
  [embassy.title, "Consular services and an interactive atlas · Preview"],
  [bullRun.title, "A 3D chase through nine destinations"],
  ["Kumayiri", "Comic creation · Google DeepMind hackathon winner"],
  ["OFF/ANGLE", "AI for technology due diligence"],
  ["DiDi", "Private equity research · Techstars"],
  [humanNeedsIndex.title, "How AI could change access to housing, food and care"],
];

const highlights = [
  ...featured,
  ["ZeeMe (My AI Companion)", "An AI companion with a memory across voice and text"],
  ["Marison Energy Systems", "Cross-border energy advisory · Client site"],
  ["LessonCraft", "Lesson planning for teachers"],
];

export const isFeatured = (p: WorkProject) => featured.some(([title]) => p.title === title);
export const feature = (p: WorkProject) => highlights.find(([title]) => p.title.startsWith(title))?.[1];

export function ordered(list: Project[]) {
  const rank = (p: WorkProject) => {
    const index = highlights.findIndex(([title]) => p.title.startsWith(title));
    return index === -1 ? highlights.length : index;
  };
  const projects: WorkProject[] = list.map(p => ({ ...p, ...projectLinks(p) }));
  for (const local of [shelf2Skillet, humanNeedsIndex, bullRun, embassy]) {
    const links = projectLinks(local);
    if (!projects.some(p => p.title === local.title || (links.liveUrl && p.liveUrl === links.liveUrl))) {
      projects.push({ ...local, ...links });
    }
  }
  return projects.sort((a, b) => rank(a) - rank(b));
}
