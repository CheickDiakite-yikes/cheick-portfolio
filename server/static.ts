import express, { type Express } from "express";
import fs from "fs";
import path from "path";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  const template = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
  // Only the production build bundles the React tree and shader imports.
  const { renderPage } = require("./render") as typeof import("./render");
  app.get("/index.html", (_req, res) => res.redirect(301, "/"));
  app.use("/assets", express.static(path.join(distPath, "assets"), { immutable: true, maxAge: "1y" }));
  app.use(express.static(distPath, { index: false, redirect: false }));
  app.get("/{*path}", async (req, res) => {
    const route = req.path.replace(/\/+$/, "") || "/";
    if (route === "/admin") {
      return res.set("X-Robots-Tag", "noindex").type("html").send(template);
    }
    const { status, html } = await renderPage(route, req.originalUrl.slice(req.path.length + 1), template);
    res.status(status).type("html").send(html);
  });
}
