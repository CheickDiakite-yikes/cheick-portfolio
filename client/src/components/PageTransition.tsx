import { useLocation, useSearch } from "wouter";
import { useEffect, useRef, type ReactNode } from "react";

export function PageTransition({ children, title }: { children: ReactNode; title?: string }) {
  const [path] = useLocation();
  const search = useSearch();
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    panel.current?.scrollTo(0, 0);
  }, [path, search]);
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, [path]);
  return (
    <main className="page-scroll" aria-label={title} ref={panel} tabIndex={-1}>
      <div className="sheet" key={path}>{children}</div>
    </main>
  );
}
