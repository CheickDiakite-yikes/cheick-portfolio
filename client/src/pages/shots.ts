/** Screenshots of current and archived projects, keyed by title. */
const SHOTS: [string, string][] = [
  ["Human Needs Index", "human-needs-index"],
  ["Soulnests", "soulnests"],
  ["Shelf2Skillet", "shelf2skillet"],
  ["Apex Capital", "apex-capital"],
  ["EchoLingo", "echolingo"],
  ["LucentHire", "lucenthire"],
  ["Mosaic", "mosaic"],
  ["Sparkie", "sparkie"],
  ["Simili", "simili"],
  ["LessonCraft", "lessoncraft"],
  ["Marison", "marison"],
  ["Sun-Powered", "sun-powered"],
];
// Demo covers and the DiDi Memo artwork are list previews only.
const previews: [string, string][] = [
  ...SHOTS,
  ["Kumayiri", "kumayiri"],
  ["ZeeMe", "zeeme"],
  ["DiDi", "didi"],
  ["Bull Run! World Tour", "bull-run"],
  ["Embassy of Mali", "embassy-mali"],
  ["OFF/ANGLE", "off-angle"],
  ["Predi AI", "predi"],
  ["AuroraTravel", "auroratravel"],
  ["TeaClass", "teaclass"],
  ["Narra", "narra"],
  ["ADIOS", "adios"],
  ["PokePals", "pokepals"],
  ["Sunset Blooms", "sunset-blooms"],
];

export const thumbnailFor = (title: string) => previews.find(([name]) => title.startsWith(name))?.[1];

const galleries = new Map([
  ["Bull Run! World Tour", [
    { src: "/shots/bull-run.webp", label: "Start screen", alt: "A duck, a rabbit and a penguin race ahead of a bull in a seaside town" },
    { src: "/shots/bull-run-chase.webp", label: "Solana Village", alt: "The chase starts behind a duck on a cobbled street lined with market stalls" },
    { src: "/shots/bull-run-tour.webp", label: "World Tour", alt: "Nine illustrated city cards let players choose where to start their run" },
  ]],
  ["Embassy of Mali", [
    { src: "/shots/embassy-mali.webp", label: "Embassy preview", alt: "Embassy homepage with a map of Mali beside visa and consular service links" },
    { src: "/shots/embassy-atlas.webp", label: "Journey Through Mali", alt: "Interactive atlas showing the Green Sahara and a timeline of Mali’s history" },
    { src: "/shots/embassy-forms.webp", label: "Consular forms", alt: "Document library for selecting and completing consular forms" },
    { src: "/shots/embassy-culture.webp", label: "Culture and arts", alt: "Malian instruments above the music section of the cultural archive" },
  ]],
  ["Kumayiri", [
    { src: "/shots/kumayiri.webp", label: "Demo cover", alt: "Kumayiri title surrounded by illustrated superhero panels" },
    { src: "/shots/kumayiri-editor.webp", label: "Early comic editor", alt: "Comic page in the prototype editor with character and story controls on the right" },
    { src: "/shots/kumayiri-panels.webp", label: "Panel layout", alt: "Overlapping comic panels follow a chase above a city street" },
  ]],
]);

export const shotsFor = (title: string) => {
  const gallery = galleries.get(title);
  if (gallery) return gallery;
  if (title === "OFF/ANGLE") return [{
    src: "/shots/off-angle.webp",
    label: "OFF/ANGLE",
    alt: "OFF/ANGLE landing page with light streaming through a concrete doorway",
  }];
  if (title.startsWith("ZeeMe")) return [{
    src: "/shots/zeeme.jpg",
    label: "Hackathon cover",
    alt: "ZeeMe hackathon cover showing friends with a phone, a glowing robot and features for voice, camera, Gmail and Calendar",
  }];
  const hit = SHOTS.find(([t]) => title.startsWith(t));
  return hit ? [{ src: `/shots/${hit[1]}.jpg`, label: "Home screen", alt: `${title} home screen` }] : [];
};
