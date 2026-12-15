import { projectLinks } from "@shared/projectLinks";
import { renderToString } from "react-dom/server";
import { QueryClient, dehydrate } from "@tanstack/react-query";
import { Router } from "wouter";
import App from "@/App";
import { ordered } from "@/pages/projects/data";
import { pages, safeJson } from "@shared/seo";
import { storage } from "./storage";
import { getProjectDocDetailByTitle } from "./projectDocs";

export async function renderPage(path: string, search: string, template: string) {
  // Never share the public query cache between requests or load admin data.
  const client = new QueryClient();
  let found = Object.hasOwn(pages, path);
  if (path === "/projects" || /^\/projects\/[^/]+$/.test(path)) {
    const projects = (await storage.getProjects()).map(p => ({ ...p, ...projectLinks(p) }));
    client.setQueryData(["/api/projects"], projects);
    if (path !== "/projects") {
      const project = ordered(projects).find(p => path === "/projects/" + p.id);
      found = !!project;
      if (project && typeof project.id === "number") {
        const doc = getProjectDocDetailByTitle(project.title);
        client.setQueryData([`/api/projects/${project.id}/details`], {
          overview: doc?.overview || project.description,
          techStack: doc?.techStack?.length ? doc.techStack : project.tags,
          readme: doc?.readme || "",
        });
      }
    }
  } else if (path === "/research" || path === "/blog" || /^\/blog\/[^/]+$/.test(path)) {
    const posts = await storage.getBlogPosts(true);
    client.setQueryData(["/api/blog?published=true"], posts);
    if (path.startsWith("/blog/")) found = posts.some(post => path === "/blog/" + post.id);
  } else if (path === "/guestbook") {
    client.setQueryData(["/api/guestbook"], await storage.getGuestbookEntries(true));
  }

  // React 19 lifts metadata and image preloads to the start of the fragment.
  // Keep the body tree identical to the browser for hydration.
  const markup = renderToString(<Router ssrPath={path} ssrSearch={search}><App client={client} /></Router>);
  const head = markup.match(/^(?:(?:<title>[^<]*<\/title>)|(?:<(?:meta|link) [^>]*>))+/)?.[0] ?? "";
  const state = safeJson(dehydrate(client));
  const html = template.replace("</head>", () => head + "</head>")
    .replace('<div id="root"></div>', () => '<div id="root">' + markup.slice(head.length) +
      '</div><script id="public-data" type="application/json">' + state + '</script>');
  return { html, status: found ? 200 : 404 };
}
