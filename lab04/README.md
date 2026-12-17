# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Jiayu Li |
| **Nickname** | Isa |
| **Student ID** | 692115503 |
| **Section** | 701 |

## How to run

`cd lab04`, then run `npm install`, `npm run warmup`, `npm test`, and `npm start` (http://localhost:3000).

## My API

| Request | Answer |
|---|---|
| `GET /api/hello` | 200, greeting JSON message `{ "message": "Sawasdee from Kad Café" }` |
| `GET /api/shop` | 200, the shop object (`data/shop.json`) |
| `GET /api/menu` | 200, all 9 menu items |
| `GET /api/menu?category=drink` | 200, menu items filtered by `category` query |
| `GET /api/menu/:id` | 200, matching menu item object; 404 `{ "error": "No menu item with id <id>" }` when not found |
| `POST /api/orders` | 201, created order `{ id, itemId, name, qty, total }` with server-side price calculation; 400 `{ "error": "..." }` for invalid `itemId` or `qty` |
| `GET /api/orders` | 200, array of current in-memory orders |
| `DELETE /api/orders/:id` | 204, empty body when order is removed; 404 `{ "error": "..." }` when order ID is not found |
| `ANY /api/*` (unmatched) | 404 `{ "error": "No route <METHOD> <originalUrl>" }` |

## Screenshot

_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._

[screenshot.png]

## What I learned today

A `400` status code means the client sent an invalid request (such as an unknown `itemId` or a `qty` that is not an integer of at least 1), whereas `404` means the requested item, order, or `/api` route does not exist. Orders disappear after restarting the server because `orders` and `nextId` are kept in memory rather than saved to a database or file.

## AI-use statement

Used AI to help write and review Express route handlers, explain status codes and routing rules, and draft this `README.md`; I reviewed all code and can explain every line.
