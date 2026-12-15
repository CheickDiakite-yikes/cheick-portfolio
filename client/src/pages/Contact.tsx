import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Check, Copy, Github, Linkedin, Send, Twitter } from "lucide-react";

const formSchema = z.object({
  email: z.string().trim().email(),
  subject: z.string().trim().min(5, "Use at least 5 characters."),
  message: z.string().trim().min(10, "Use at least 10 characters."),
});

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/CheickDiakite-yikes",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/cheickdiakite/",
    icon: Linkedin,
  },
  {
    label: "X",
    href: "https://x.com/cheicolate",
    icon: Twitter,
  },
];

const primaryEmail = "contact@cheickdiakite.com";

export default function Contact() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(0);

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const res = await apiRequest("POST", "/api/contact", values);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Message sent", description: "Thanks for reaching out! I'll get back to you soon." });
      form.reset();
      setSent((n) => n + 1);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
    },
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", subject: "", message: "" },
  });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopied(true);
      toast({ title: "Copied", description: "Email address copied." });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast({ title: "Copy failed", description: "Please copy manually.", variant: "destructive" });
    }
  }

  return (
    <div className="correspondence">
      <div className="actions">
        <a href={`mailto:${primaryEmail}`}>{primaryEmail}</a>
        <button className="text-link" onClick={handleCopyEmail} aria-label="Copy email address">
          {copied ? <Check /> : <Copy />}
        </button>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(v => mutation.mutate(v))} className="letter">
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem>
              <FormLabel>Your email</FormLabel>
              <FormControl><Input type="email" autoComplete="email" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="subject" render={({ field }) => (
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <FormControl><Input {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="message" render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl><Textarea {...field} rows={4} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <Button type="submit" disabled={mutation.isPending} className="send">
            {mutation.isPending ? "Sending…" : sent ? "Send another message" : "Send message"} <Send />
          </Button>
        </form>
      </Form>
      <div className="actions">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a className="text-link" key={href} href={href} target="_blank" rel="noopener noreferrer">
            <Icon /> {label}
          </a>
        ))}
      </div>
    </div>
  );
}
