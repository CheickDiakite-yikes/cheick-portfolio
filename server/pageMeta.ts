import { ordered } from "@/pages/projects/data";
import { pages, site } from "@shared/seo";
import { storage } from "./storage";

export async function sitemap() {
  const [projects, posts] = await Promise.all([storage.getProjects(), storage.getBlogPosts(true)]);
  const paths = [
    ...Object.keys(pages),
    ...ordered(projects).map(p => "/projects/" + encodeURIComponent(p.id)),
    ...posts.map(p => "/blog/" + p.id),
  ];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map(path => "  <url><loc>" + site + path + "</loc></url>").join("\n") + "\n</urlset>";
}
