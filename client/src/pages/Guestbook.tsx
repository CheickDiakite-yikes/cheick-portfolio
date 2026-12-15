import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, Feather } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { GuestbookEntry } from "@shared/schema";
import { LoadError } from "@/components/Section";
import "@/styles/guestbook.css";

const formSchema = z.object({
  name: z.string().trim().min(2, "Use at least 2 characters."),
  message: z.string().trim().min(5, "Use at least 5 characters."),
});

const views = [
  { id: "niger", label: "Niger River" },
  { id: "djenne", label: "Djenné" },
  { id: "boston", label: "Boston Harbor" },
];
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "America/New_York" });
const number = (n: number) => String(n).padStart(2, "0");

function Postmark({ date }: { date: Date }) {
  return (
    <div className="postmark">
      <div>
        <span lang="fr">Carte postale</span>
        <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>
      </div>
      <div className="postage" aria-hidden="true">
        <img src="/folio/icons/notes.webp" alt="" />
        <svg viewBox="0 0 100 44" fill="none" stroke="currentColor">
          <circle cx="23" cy="22" r="20" />
          <circle cx="23" cy="22" r="16" strokeDasharray="1 2" />
          <path d="M23 9v26M10 22h26M16 15l14 14M16 29l14-14" />
          {[0, 5, 10, 15].map(y => <path key={y} transform={`translate(0 ${y})`} d="M42 14c8-6 15 5 24 0s16 5 27 0" />)}
        </svg>
      </div>
    </div>
  );
}

export default function Guestbook() {
  const { toast } = useToast();
  const [writing, setWriting] = useState(false);
  const [index, setIndex] = useState(0);
  const [view, setView] = useState(0);
  const sign = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { data: entries = [], isLoading, isError, refetch } = useQuery<GuestbookEntry[]>({
    queryKey: ["/api/guestbook"],
  });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", message: "" },
  });

  function closeEditor() {
    setWriting(false);
    requestAnimationFrame(() => sign.current?.focus());
  }

  const mutation = useMutation({
    // The original guestbook stored each note's stationery choice in color.
    mutationFn: (values: z.infer<typeof formSchema>) =>
      apiRequest("POST", "/api/guestbook", { ...values, color: views[view].id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/guestbook"] });
      toast({ title: "Thank you", description: "Your note will appear after review." });
      form.reset();
      closeEditor();
    },
    onError: () => toast({ title: "Couldn’t post your note. Please try again.", variant: "destructive" }),
  });

  const current = Math.min(index, Math.max(0, entries.length - 1));
  const entry = entries[current];
  const scene = views.find(v => v.id === entry?.color) ?? views[current % views.length];
  function turn(direction: number) {
    if (entries.length > 1) setIndex((current + direction + entries.length) % entries.length);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
      if (e.target !== document.body && !(e.target instanceof Element && e.target.closest("main"))) return;
      if (writing) {
        if (e.key === "Escape" && !mutation.isPending) closeEditor();
      } else if (entries.length > 1 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        turn(e.key === "ArrowLeft" ? -1 : 1);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [writing, mutation.isPending, current, entries.length]);

  if (isError && !writing) return <LoadError item="guestbook entries" retry={refetch} />;
  if (isLoading && !writing) return <p className="message" role="status">Loading guestbook…</p>;

  return (
    <div className="guestbook">
      {writing ? (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(v => mutation.mutate(v))}>
            <div className="postcard-stack">
              <div className="postcard postcard-editor" data-view={views[view].id}>
                <Postmark date={new Date()} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem className="postcard-field">
                    <FormLabel>Public note</FormLabel>
                    <FormControl><Textarea autoFocus readOnly={mutation.isPending} placeholder="Leave a few words…" rows={2} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem className="postcard-field">
                    <FormLabel>Your name</FormLabel>
                    <FormControl><Input readOnly={mutation.isPending} autoComplete="name" placeholder="Sign here" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="postcard-landscape" />
              </div>
            </div>
            <div className="postcard-nav" role="group" aria-label="Choose a postcard illustration">
              <button type="button" disabled={mutation.isPending} aria-label="Previous illustration" onClick={() => setView((view + views.length - 1) % views.length)}><ArrowLeft /></button>
              <span aria-live="polite">{views[view].label}</span>
              <button type="button" disabled={mutation.isPending} aria-label="Next illustration" onClick={() => setView((view + 1) % views.length)}><ArrowRight /></button>
            </div>
            <p className="review-note">Your note will appear here after review.</p>
            <div className="postcard-actions">
              <button type="button" className="text-link" disabled={mutation.isPending} onClick={closeEditor}>Cancel</button>
              <button className="guest-sign" type="submit" disabled={mutation.isPending}>
                <Feather /> {mutation.isPending ? "Posting…" : "Post note"}
              </button>
            </div>
          </form>
        </Form>
      ) : (
        <>
          <div className="postcard-stack" aria-live="polite" aria-atomic="true"
            onTouchStart={e => {
              const t = e.touches[0];
              touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
            }}
            onTouchEnd={e => {
              const start = touch.current;
              touch.current = null;
              if (!start) return;
              const dx = e.changedTouches[0].clientX - start.x;
              const dy = e.changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) turn(dx < 0 ? 1 : -1);
            }}>
            <figure className="postcard" key={entry?.id} data-view={scene.id}>
              <Postmark date={entry ? new Date(entry.createdAt) : new Date()} />
              <div className="postcard-body">
                <blockquote dir="auto">{entry?.message ?? "Be the first to leave a note."}</blockquote>
                {entry && <p className="signature" dir="auto">{entry.name}</p>}
              </div>
              <div className="postcard-landscape" role="img" aria-label={scene.label} />
            </figure>
          </div>
          <div className="postcard-controls">
            {entries.length > 1 && (
              <div className="postcard-nav" role="group" aria-label="Browse postcards">
                <button aria-label="Previous postcard" onClick={() => turn(-1)}><ArrowLeft /></button>
                <span>{number(current + 1)} <i>/</i> {number(entries.length)}</span>
                <button aria-label="Next postcard" onClick={() => turn(1)}><ArrowRight /></button>
              </div>
            )}
            <button className="guest-sign" aria-label="Sign the guestbook" ref={sign} onClick={() => setWriting(true)}>
              <Feather /> <span>Sign<span className="sign-long"> the guestbook</span></span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
