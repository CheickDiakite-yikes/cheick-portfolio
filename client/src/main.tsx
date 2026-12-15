import { Router } from "wouter";
import { hydrate } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/caveat/latin-500.css";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "./index.css";
import "./styles/folio.css";

const root = document.getElementById("root")!;
const state = document.getElementById("public-data");
if (state?.textContent) {
  hydrate(queryClient, JSON.parse(state.textContent));
  state.remove();
  hydrateRoot(root, <Router><App /></Router>);
} else {
  createRoot(root).render(<App />);
}
