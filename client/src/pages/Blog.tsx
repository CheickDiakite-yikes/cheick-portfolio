import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, useSearchParams } from "wouter";
import { Check, Copy, Share2 } from "lucide-react";
import type { BlogPost } from "@shared/schema";
import { MarkdownNote } from "@/components/MarkdownNote";
import { Back, Entry, Heading, LoadError } from "@/components/Section";

const noteDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const usePosts = () => useQuery<BlogPost[]>({ queryKey: ["/api/blog?published=true"] });
const duration = (p: BlogPost) => Math.max(1, Math.round((p.content || p.excerpt).trim().split(/\s+/).length / 220));
const byline = (p: BlogPost) => `${noteDate.format(new Date(p.createdAt))} · ${duration(p)} min read`;

export default function Blog() {
  const [, params] = useRoute("/blog/:id");
  const { data = [], isLoading, isError, refetch } = usePosts();
  const posts = [...data].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  if (isError) return <LoadError item="the notes" retry={refetch} />;
  if (isLoading) return <p role="status" className="message">Loading notes…</p>;
  if (params?.id) {
    const index = posts.findIndex(p => String(p.id) === params.id);
    if (index < 0) return <><Back href="/blog">All notes</Back><Heading title="Note not found" /></>;
    return <Essay post={posts[index]} next={posts.length > 1 ? posts[(index + 1) % posts.length] : undefined} />;
  }
  return (
    <>
      <div className="index-list">
        {posts.map(post => <Entry key={post.id} label={byline(post)} title={post.title} href={`/blog/${post.id}`} />)}
      </div>
      {!posts.length && <p className="message">No published notes yet.</p>}
    </>
  );
}

// Link to the published essays by subject so IDs can differ between environments.
const questions = [
  { topic: "Neuroscience", question: "How much of consciousness can brain activity explain?", match: /dualism in neuroscience/i },
  { topic: "Artificial intelligence", question: "What would I want a world after AGI to look like?", match: /my ideal world/i },
  { topic: "Quantum computing", question: "What happens when AI meets quantum computing?", match: /quantum computing/i },
  { topic: "Health & technology", question: "What do GLP-1 and GPT-4 have in common?", match: /GLP-1/i },
];

export function Research() {
  const { data = [], isLoading, isError, refetch } = usePosts();
  const essays = questions.flatMap(q => {
    const post = data.find(p => q.match.test(p.title));
    return post ? [{ ...q, id: post.id }] : [];
  });
  return (
    <>
      <p className="research-intro">Questions I’ve explored in my essays.</p>
      {isError ? <LoadError item="the essays" retry={refetch} /> :
        isLoading ? <p role="status" className="message">Loading essays…</p> :
        <div className="index-list">
          {essays.map(e => <Entry key={e.id} label={e.topic} title={e.question} href={`/blog/${e.id}?from=research`} />)}
          {!essays.length && <p className="message">No research essays available.</p>}
        </div>}
    </>
  );
}

function Essay({ post, next }: { post: BlogPost; next?: BlogPost }) {
  const [params] = useSearchParams();
  const [status, setStatus] = useState("");
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator.share === "function"), []);
  const fromResearch = params.get("from") === "research";
  const url = `https://cheickdiakite.com/blog/${post.id}`;
  async function copy() {
    try { await navigator.clipboard.writeText(url); setStatus("Copied"); }
    catch { setStatus("Copy the address from your browser"); }
  }
  async function share() {
    try { await navigator.share({ title: post.title, text: post.excerpt, url }); }
    catch (error) { if ((error as Error).name !== "AbortError") await copy(); }
  }
  return (
    <article className="reading">
      <Back href={fromResearch ? "/research" : "/blog"}>{fromResearch ? "Research" : "Notes"}</Back>
      <header>
        <p className="caption">{byline(post)}</p>
        <h1>{post.title}</h1>
      </header>
      <div className="actions">
        <button className="text-link" onClick={copy} aria-live="polite">
          {status === "Copied" ? <Check /> : <Copy />} {status || "Copy link"}
        </button>
        {canShare && <button className="text-link" onClick={share}><Share2 /> Share</button>}
      </div>
      <MarkdownNote content={post.content.replace(/^\s*#\s+[^\n]*\n+/, "") || post.excerpt} />
      {next && <Entry href={`/blog/${next.id}`} label="Next note" title={next.title} />}
    </article>
  );
}
