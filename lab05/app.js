// 953261 Lab 5 — Kad Café Website with EJS

import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

// Read menu data
const menu = JSON.parse(
  await readFile(new URL("./data/menu.json", import.meta.url), "utf8")
);

// Read shop data
const shop = JSON.parse(
  await readFile(new URL("./data/shop.json", import.meta.url), "utf8")
);

export const app = express();

// Middleware
app.use(logger);
app.use(express.static("public"));
app.use(express.json());

// Task 1a — Set EJS as the view engine
app.set("view engine", "ejs");

// Task 1b — Home page
app.get("/", (req, res) => {
  res.render("home", {
    title: "Home",
    shop
  });
});

// Task 3 — Menu page
app.get("/menu", (req, res) => {
  const category = req.query.category;

  const items = category
    ? menu.filter((item) => item.category === category)
    : menu;

  res.render("menu", {
    title: "Menu",
    items
  });
});

// Task 4 — One menu item or 404
app.get("/menu/:id", (req, res) => {
  const id = req.params.id;

  const item = menu.find((item) => item.id === id);

  if (!item) {
    return res.status(404).render("404", {
      title: "Not found"
    });
  }

  res.render("item", {
    title: item.name,
    item
  });
});

// Task 6 — About page
app.get("/about", (req, res) => {
  res.render("about", {
    title: "About",
    shop
  });
});

// Task 5 — Every other address (MUST BE LAST)
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Not found"
  });
});