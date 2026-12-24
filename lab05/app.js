import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8"));
const shop = JSON.parse(await readFile(new URL("./data/shop.json", import.meta.url), "utf8"));

export const app = express();
app.use(logger);
app.use(express.static("public"));

// Task 1a
app.set("view engine", "ejs");

// Task 1b — home page
app.get("/", (req, res) => {
  res.render("home", { title: "Home", shop });
});

// Task 3 — menu page, with optional category filter
app.get("/menu", (req, res) => {
  const { category } = req.query;
  const items = category ? menu.filter((item) => item.category === category) : menu;
  res.render("menu", { title: "Menu", items });
});

// Task 4 — one item, or 404
app.get("/menu/:id", (req, res) => {
  const item = menu.find((m) => m.id === req.params.id);
  if (!item) {
    return res.status(404).render("404", { title: "Not found" });
  }
  res.render("item", { title: item.name, item });
});
app.use((req, res) => {
  res.status(404).render("404", { title: "Not found" });
});