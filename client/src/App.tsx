import { PageHead } from "@/components/PageHead";
import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Projects from "@/pages/Projects";
import Resume, { Investor, Technologist } from "@/pages/Resume";
import Blog, { Research } from "@/pages/Blog";
import Guestbook from "@/pages/Guestbook";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const Admin = lazy(() => import("@/pages/Admin"));

export default function App({ client = queryClient }: { client?: typeof queryClient }) {
  return (
    <QueryClientProvider client={client}>
      <PageHead />
      <TooltipProvider>
        <Toaster />
        <Switch>
          <Route path="/admin">
            <div className="admin-page">
              <Suspense fallback="Loading…"><Admin /></Suspense>
            </div>
          </Route>
          <Route>
            <Layout>
              <Switch>
                <Route path="/" component={Home} />
                <Route path="/projects/:id?" component={Projects} />
                <Route path="/blog/:id?" component={Blog} />
                <Route path="/research" component={Research} />
                <Route path="/technologist" component={Technologist} />
                <Route path="/investor" component={Investor} />
                <Route path="/about" component={About} />
                <Route path="/resume" component={Resume} />
                <Route path="/guestbook" component={Guestbook} />
                <Route path="/contact" component={Contact} />
                <Route component={NotFound} />
              </Switch>
            </Layout>
          </Route>
        </Switch>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
