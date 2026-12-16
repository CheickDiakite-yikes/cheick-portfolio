import { getProjectDocDetailByTitle } from "./projectDocs";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { projectLinks } from "@shared/projectLinks";
import { projects } from "@shared/schema";

const REQUIRED_PROJECTS = [
  {
    title: "Soulnests",
    color: "yellow",
    createdAt: "2026-02-19 03:40:36",
  },
  {
    title: "Predi AI",
    color: "blue",
    createdAt: "2026-02-19 03:40:35",
  },
  {
    title: "ZeeMe (My AI Companion)",
    color: "pink",
    createdAt: "2026-02-19 03:39:34.323",
  },
  {
    title: "Sparkie (Insparkie)",
    color: "blue",
    createdAt: "2026-02-19 03:38:34.323",
  },
  {
    title: "OFF/ANGLE",
    previousTitle: "TIGGY",
    color: "blue",
    createdAt: "2026-02-19 03:38:00.000",
  },
  {
    title: "LessonCraft",
    color: "yellow",
    createdAt: "2026-02-19 03:37:54.323",
  },
  {
    title: "Simili (AI Life Simulator)",
    color: "green",
    createdAt: "2026-02-19 03:37:34.323",
  },
  {
    title: "Kumayiri",
    color: "yellow",
    createdAt: "2026-02-19 03:36:34.323",
  },
  {
    title: "DiDi",
    color: "green",
    createdAt: "2026-02-19 03:35:34.323",
  },
  {
    title: "EchoLingo",
    color: "yellow",
    createdAt: "2026-02-19 03:34:34.323",
  },
  {
    title: "Mosaic",
    color: "pink",
    createdAt: "2026-02-19 03:33:34.323",
  },
  {
    title: "AuroraTravel",
    color: "blue",
    createdAt: "2026-02-19 03:32:34.323",
  },
  {
    title: "TeaClass",
    color: "green",
    createdAt: "2026-02-19 03:31:34.323",
  },
  {
    title: "LucentHire",
    color: "yellow",
    createdAt: "2026-02-19 03:30:34.323",
  },
  {
    title: "Narra",
    color: "pink",
    createdAt: "2026-02-19 03:29:34.323",
  },
  {
    title: "Apex Capital AI",
    color: "green",
    createdAt: "2026-02-19 03:27:34.323",
  },
  {
    title: "ADIOS",
    color: "blue",
    createdAt: "2026-02-19 03:26:34.323",
  },
  {
    title: "Shorty",
    color: "pink",
    createdAt: "2026-02-19 03:25:34.323",
  },
  {
    title: "PokePals",
    color: "yellow",
    createdAt: "2026-02-19 03:24:34.323",
  },
  {
    title: "Marison Energy Systems",
    color: "orange",
    createdAt: "2026-02-19 03:20:00.000",
  },
  {
    title: "Sun-Powered Water Works",
    color: "green",
    createdAt: "2026-02-19 03:15:00.000",
  },
  {
    title: "Sunset Blooms",
    color: "pink",
    createdAt: "2026-02-19 03:10:00.000",
  },
];

export async function seedProjects() {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool);

  try {
    const existing = await db.select().from(projects);
    const existingByTitle = new Map(existing.map(p => [p.title, p]));

    let inserted = 0;
    let updated = 0;

    // Use the same copy and full stack as the detail pages and the import script.
    const catalog = REQUIRED_PROJECTS.map(entry => {
      const doc = getProjectDocDetailByTitle(entry.title);
      if (!doc?.overview || !doc.techStack.length) {
        throw new Error(`Missing portfolio details for ${entry.title}`);
      }
      return { ...entry, description: doc.overview, tags: doc.techStack };
    });

    for (const proj of catalog) {
      const { liveUrl, sourceUrl } = projectLinks(proj);
      // Rename in place so existing bookmarks and search results keep their project ID.
      const existingProj = existingByTitle.get(proj.title) ??
        (proj.previousTitle ? existingByTitle.get(proj.previousTitle) : undefined);

      if (!existingProj) {
        await pool.query(
          `INSERT INTO projects (title, description, tags, color, live_url, source_url, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [proj.title, proj.description, proj.tags, proj.color, liveUrl, sourceUrl, proj.createdAt]
        );
        inserted++;
      } else {
        await pool.query(
          `UPDATE projects SET description = $1, tags = $2, color = $3, live_url = $4, source_url = $5, created_at = $6, title = $7 WHERE id = $8`,
          [proj.description, proj.tags, proj.color, liveUrl, sourceUrl, proj.createdAt, proj.title, existingProj.id]
        );
        updated++;
      }
    }

    if (inserted > 0 || updated > 0) {
      console.log(`[seed] Projects synced: ${inserted} inserted, ${updated} updated`);
    } else {
      console.log(`[seed] All ${REQUIRED_PROJECTS.length} projects already up to date`);
    }
  } catch (err) {
    console.error("[seed] Error seeding projects:", err);
  } finally {
    await pool.end();
  }
}
