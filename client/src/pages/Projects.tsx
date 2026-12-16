import { Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Project } from "@shared/schema";
import { useRoute, useSearchParams } from "wouter";
import { Back, Entry, Heading, LoadError } from "@/components/Section";
import { categories, categoryOf, feature, isFeatured, ordered } from "./projects/data";
import { thumbnailFor } from "./shots";
import { ProjectDetail } from "./projects/ProjectDetail";

const searchText = (value: string) => value.toLowerCase().replace(/!/g, "").replace(/shelf\s*2\s*skillets?/, "shelf2skillet").replace(/tiggy|off[ /-]*angle/g, "offangle");

const useProjects = () => useQuery<Project[]>({ queryKey: ["/api/projects"] });

export function ProjectFilters() {
  const [filters, setFilters] = useSearchParams();
  const { data, isError } = useProjects();
  if (!data || isError) return null;
  const projects = ordered(data);
  const category = filters.get("category") ?? "";
  const query = filters.get("q") ?? "";

  function update(key: string, value: string) {
    const next = new URLSearchParams(filters);
    if (value) next.set(key, value);
    else next.delete(key);
    setFilters(next, { replace: true });
  }

  return (
    <div className="work-tools">
      <label>
        <Search size={18} strokeWidth={1.5} aria-hidden="true" />
        <input value={query} placeholder="Search projects" aria-label="Search projects or technology"
          onChange={e => update("q", e.target.value)} />
      </label>
      {query && <button aria-label="Clear search" onClick={() => update("q", "")}><X size={17} /></button>}
      <select aria-label="Project category" value={category} onChange={e => update("category", e.target.value)}>
        <option value="">All projects</option>
        {categories.filter(c => projects.some(p => categoryOf(p).id === c.id)).map(c =>
          <option value={c.id} key={c.id}>{c.label}</option>
        )}
      </select>
    </div>
  );
}

export default function Projects() {
  const [, params] = useRoute("/projects/:id");
  const [filters, setFilters] = useSearchParams();
  const { data = [], isLoading, isError, refetch } = useProjects();
  const category = filters.get("category") ?? "";
  const query = filters.get("q") ?? "";
  const search = searchText(query.trim());
  const suffix = filters.size ? `?${filters}` : "";
  const projects = ordered(data);
  const matches = projects.filter(p => {
    if (category && categoryOf(p).id !== category) return false;
    const generatesImages = p.tags.some(tag => /\bimage\b|^Imagen |^DALL·E /i.test(tag));
    return searchText([p.title, p.description, ...p.tags, feature(p),
      generatesImages ? "image generation" : ""].join(" ")).includes(search);
  });
  if (isError) return <LoadError item="the projects" retry={refetch} />;
  if (isLoading) return <p role="status" className="message">Loading projects…</p>;
  if (params?.id) {
    const project = projects.find(p => String(p.id) === params.id);
    if (!project) return <><Back href="/projects">All projects</Back><Heading title="Project not found" /></>;
    const index = matches.indexOf(project);
    const next = matches.length > 1 && index >= 0 ? matches[(index + 1) % matches.length] : undefined;
    return <ProjectDetail key={project.id} project={project} next={next} suffix={suffix} />;
  }

  return (
    <>
      <div className="index-list work-list" aria-label={`${matches.length} ${matches.length === 1 ? "project" : "projects"}`}>
        {matches.map(p => (
          <Entry key={p.id} href={`/projects/${p.id}${suffix}`} title={p.title} featured={isFeatured(p)} thumbnail={thumbnailFor(p.title)}>
            {feature(p) ?? categoryOf(p).label}
          </Entry>
        ))}
      </div>
      {!projects.length ? <p className="message">No published projects yet.</p> : !matches.length &&
        <p className="message" role="status">No matches. <button className="text-link" onClick={() => setFilters({}, { replace: true })}>Clear filters</button></p>}
    </>
  );
}
