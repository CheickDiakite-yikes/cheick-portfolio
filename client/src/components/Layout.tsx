import { useEffect, useRef, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { X } from "lucide-react";
import { PageTransition } from "./PageTransition";
import { Heading } from "./Section";
import { ProjectFilters } from "@/pages/Projects";
import { Breeze } from "./Breeze";

const tabs = [
  { href: "/projects", label: "Projects", icon: "research" },
  { href: "/blog", label: "Notes", icon: "notes" },
  { href: "/technologist", label: "Technologist", icon: "work" },
  { href: "/investor", label: "Investor", icon: "investor" },
  { href: "/about", label: "About", icon: "about" },
];
const more = [
  { href: "/resume", label: "Résumé" },
  { href: "/guestbook", label: "Guestbook" },
  { href: "/contact", label: "Contact" },
];

function Sections({ active, onSelect }: { active: string; onSelect?: () => void }) {
  return (
    <nav className={onSelect ? "menu-sections" : "section-tabs"} aria-label="Main sections">
      {tabs.map(({ href, label, icon }) => (
        <Link key={href} href={href} aria-current={href === active ? "page" : undefined} onClick={onSelect}>
          <img className="motif" alt="" src={`/folio/icons/${icon}.webp`} width="192" height="192" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

function Brand({ onSelect }: { onSelect?: () => void }) {
  return <Link href="/" className="stitch wordmark" aria-label="Cheick Diakite, home" onClick={onSelect} />;
}

function Menu({ active }: { active: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const [path] = useLocation();
  useEffect(close, [path]);
  return (
    <>
      <button className="menu-trigger" aria-label="Open menu" aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}>
        <span className="stitch menu-symbol" aria-hidden="true" />
      </button>
      <dialog ref={menu} aria-label="Site menu" className="folio site-menu">
        <header className="masthead">
          <Brand onSelect={close} />
          <button className="menu-trigger" aria-label="Close menu" onClick={close} autoFocus>
            <X size={31} strokeWidth={1.35} />
          </button>
        </header>
        <div className="menu-content">
          <span className="stitch north-star" aria-hidden="true" />
          <Sections active={active} onSelect={close} />
          <nav className="more-links" aria-label="More">
            {more.map(({ href, label }) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
          </nav>
        </div>
      </dialog>
    </>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  const home = path === "/";
  const route = path.replace(/\/$/, "");
  const research = route === "/research";
  const section = research ? "/blog" : "/" + path.split("/")[1];
  const current = [...tabs, ...more].find(({ href }) => href === section);
  const heading = current && (research || current.href === route) ? current.label : undefined;

  return (
    <div className={`folio ${home ? "is-cover" : "is-page"}`}>
      <Breeze home={home} />
      <header className="masthead">
        {!home && <Brand />}
        <Menu active={section} />
      </header>
      {heading && <Heading title={heading}>
        {section === "/projects" && <ProjectFilters />}
        {section === "/investor" && <p className="section-intro">At Bain, I conduct technology due diligence for private equity firms. Across my career, I’ve evaluated over 130 private market opportunities and more than $11 billion in transactions.</p>}
        {section === "/technologist" && <p className="section-intro">I’m an AI engineer in Boston. At Bain, I test how easily AI could replicate a software product. On my own time, I build apps that help people cook, reflect and tell stories.</p>}
        {section === "/blog" && (
          <nav className="note-views" aria-label="Browse notes">
            <Link href="/blog" aria-current={!research ? "page" : undefined}>All notes</Link>
            <Link href="/research" aria-current={research ? "page" : undefined}>Research</Link>
          </nav>
        )}
      </Heading>}
      {home ? children : <PageTransition title={heading}>{children}</PageTransition>}
      <Sections active={section} />
    </div>
  );
}
