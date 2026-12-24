# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | Jiayu Li |
| **Nickname** | Isa |
| **Student ID** | 692115503 |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| `/menu` | `menu.ejs` | `title`, `items` |
| `/menu/:id` | `item.ejs` | `title`, `item` |
| any other address | `404.ejs` | `title` |

## Screenshot

![My Kad Café menu page](screenshot.png)

## What I learned today

Today I learned how to build server‑rendered web pages using Express and EJS templates. I practised using `res.render()` to pass data from the server to template files. I understood how to use EJS tags `<%= %>`, `<% %>` and `<%- %>` for outputting values, writing loops/conditionals, and including partial templates.

## AI-use statement

I used AI to check my code and help fix errors. I read and understood every line of the final code I wrote, and I can explain how each part works.