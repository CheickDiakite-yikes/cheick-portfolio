import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { BlogPost, Project } from "@shared/schema";
import { pages, site, safeJson } from "@shared/seo";
import { ordered } from "@/pages/projects/data";

const person = {
  "@type": "Person", "@id": site + "/#cheick", name: "Cheick Diakite",
  url: site + "/about", image: site + "/cheick-avatar.jpg",
  homeLocation: { "@type": "City", name: "Boston, Massachusetts" },
  worksFor: { "@type": "Organization", name: "Bain & Company" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Bentley University" },
  sameAs: ["https://github.com/CheickDiakite-yikes", "https://www.linkedin.com/in/cheickdiakite/", "https://x.com/cheicolate"],
};

export function PageHead() {
  const [location] = useLocation();
  const path = location.replace(/\/$/, "") || "/";
  const projectId = path.match(/^\/projects\/([^/]+)$/)?.[1];
  const postId = path.match(/^\/blog\/(\d+)$/)?.[1];
  const projects = useQuery<Project[]>({ queryKey: ["/api/projects"], enabled: !!projectId });
  const posts = useQuery<BlogPost[]>({ queryKey: ["/api/blog?published=true"], enabled: !!postId });
  const project = projectId ? ordered(projects.data ?? []).find(p => String(p.id) === projectId) : undefined;
  const post = postId ? posts.data?.find(p => String(p.id) === postId) : undefined;
  const article = post || project;
  const page = Object.hasOwn(pages, path) ? pages[path] : undefined;
  if (!page && !article) {
    const pending = (projectId && projects.isLoading) || (postId && posts.isLoading);
    return <><title>{pending ? "Cheick Diakite" : "Page unavailable | Cheick Diakite"}</title>
      {!pending && <meta name="robots" content="noindex" />}</>;
  }

  const title = article ? article.title + " | Cheick Diakite" : page![0];
  const text = (post?.excerpt || project?.description || page?.[1] || title).replace(/\s+/g, " ").trim();
  const description = text.length > 160 ? text.slice(0, 157).replace(/\s+\S*$/, "") + "…" : text;
  const url = site + path;
  const image = site + (post ? "/og/blog/" + post.id + ".png" : "/folio/preview.jpg");
  const alt = post?.title ?? "Cheick Diakite, AI engineer and founder in Boston";
  const schema = article ? {
    "@type": post ? "BlogPosting" : "CreativeWork", name: article.title, headline: article.title,
    author: person, datePublished: post?.createdAt, keywords: project?.tags, image,
  } : path === "/" ? {
    "@type": "WebSite", name: "Cheick Diakite", author: person,
  } : {
    "@type": path === "/about" ? "ProfilePage" : path === "/contact" ? "ContactPage" :
      ["/projects", "/blog", "/research"].includes(path) ? "CollectionPage" : "WebPage",
    name: title, mainEntity: path === "/about" ? person : undefined, author: path === "/about" ? undefined : person,
  };

  return <>
    <title>{title}</title>
    {path === "/" && <link rel="preload" as="image" href="/folio/crest.webp" />}
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content={post ? "article" : "website"} />
    <meta property="og:url" content={url} />
    <meta property="og:site_name" content="Cheick Diakite" />
    <meta property="og:image" content={image} />
    <meta property="og:image:alt" content={alt} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={alt} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson({
      "@context": "https://schema.org", ...schema, url, description,
    }) }} />
  </>;
}
