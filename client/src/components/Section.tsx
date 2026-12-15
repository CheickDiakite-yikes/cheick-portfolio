import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Star } from "lucide-react";
import { Link } from "wouter";

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="page-heading">
      <span aria-hidden="true" className="stitch north-star" />
      <h1>{title}</h1>
      {children}
    </header>
  );
}

export function LoadError({ item, retry }: { item: string; retry: () => void }) {
  return <p role="alert" className="message">Couldn’t load {item}. <button className="text-link" onClick={retry}><RotateCcw /> Try again</button></p>;
}

export function Back({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}><ArrowLeft /> {children}</Link>;
}

export function Entry({ href, title, label, children, featured, thumbnail }: {
  href: string; title: string; label?: string; children?: ReactNode; featured?: boolean; thumbnail?: string;
}) {
  return (
    <Link href={href} className={thumbnail ? "entry preview-entry" : "entry"}>
      {thumbnail && <img src={`/shots/thumbs/${thumbnail}.webp`} loading="lazy" alt="" />}
      <div>
        {label && <span className="caption">{label}</span>}
        <h2>{title}{featured && <Star className="featured-star" aria-label="Featured project" role="img" />}</h2>
        {children && <p>{children}</p>}
      </div>
      <ArrowRight aria-hidden="true" strokeWidth={1.3} />
    </Link>
  );
}
