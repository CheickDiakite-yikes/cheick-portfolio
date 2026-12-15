import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { projectActions, projectLinks } from "@shared/projectLinks";
import { ArrowLeft, ArrowRight, ArrowUpRight, PlayCircle } from "lucide-react";
import { MarkdownNote } from "@/components/MarkdownNote";
import { Back, Entry, LoadError } from "@/components/Section";
import { shotsFor } from "../shots";
import { SoulnestsFeature } from "./SoulnestsFeature";
import { categoryOf, type WorkProject } from "./data";

const demoNotes: Record<string, string> = {
  DiDi: "This demo shows a tool we built for one team. DiDi’s flagship product isn’t shown.",
  "OFF/ANGLE": "This demo shows an early version of OFF/ANGLE under its original name, TIGGY.",
};

type Details = {
  overview: string;
  techStack: string[];
  readme: string;
};

export function ProjectDetail({ project, next, suffix }: { project: WorkProject; next?: WorkProject; suffix: string }) {
  const { data, isError, refetch } = useQuery<Details>({
    queryKey: [`/api/projects/${project.id}/details`],
    enabled: typeof project.id === "number",
  });
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const images = shotsFor(project.title);
  const image = images[index];
  const videoID = projectLinks(project).videoUrl?.split("/").pop();
  const demoNote = videoID && demoNotes[project.title];
  const links = projectActions(project);
  const notes = project.notes ?? data?.readme;

  return (
    <article className="reading">
      <Back href={`/projects${suffix}`}>Projects</Back>
      <header>
        <p className="caption">{categoryOf(project).label}</p>
        <h1>{project.title}</h1>
        <p>{data?.overview || project.description}</p>
      </header>
      {demoNote && <p className="tools" id="demo-note">{demoNote}</p>}
      {(links.length > 0 || videoID) && (
        <div className="actions">
          {links.map(({ label, url }) => (
            <a key={url} className="text-link" target="_blank" rel="noopener noreferrer" href={url}>{label} <ArrowUpRight /></a>
          ))}
          {videoID && <button className="text-link" aria-describedby={demoNote ? "demo-note" : undefined} aria-expanded={playing} onClick={() => setPlaying(!playing)}><PlayCircle /> {playing ? "Close demo" : "Watch demo"}</button>}
          {playing && videoID && <a className="text-link" href={`https://www.youtube.com/watch?v=${videoID}`} target="_blank" rel="noopener noreferrer">YouTube <ArrowUpRight /></a>}
        </div>
      )}
      {playing && videoID && <iframe title={`${project.title} demo`} src={`https://www.youtube-nocookie.com/embed/${videoID}`} allowFullScreen />}
      {image && !playing && (images.length === 1 ? <img src={image.src} alt={image.alt} /> : (
        <figure className="project-gallery">
          <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image in a new tab. ${image.alt}`}>
            <img src={image.src} alt={image.alt} />
          </a>
          <figcaption>
            <span aria-live="polite" aria-atomic="true">{image.label} · {index + 1} / {images.length}</span>
            <button className="text-link" aria-label="Previous image" onClick={() => setIndex((index + images.length - 1) % images.length)}><ArrowLeft /></button>
            <button className="text-link" aria-label="Next image" onClick={() => setIndex((index + 1) % images.length)}><ArrowRight /></button>
          </figcaption>
        </figure>
      ))}
      {project.title === "Soulnests" && <p><SoulnestsFeature /></p>}
      <p className="tools">{(data?.techStack.length ? data.techStack : project.tags).join(" · ")}</p>
      {isError && <LoadError item="project details" retry={refetch} />}
      {notes && (
        <details className="fold">
          <summary>Project notes</summary>
          <MarkdownNote content={notes.replace(/^\s*#\s+[^\n]*\n+/, "")} />
        </details>
      )}
      {next && <Entry title={next.title} href={`/projects/${next.id}${suffix}`} label="Next project" />}
    </article>
  );
}
