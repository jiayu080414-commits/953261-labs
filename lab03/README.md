# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | JIAYU LI |
| **Nickname** | isa |
| **Student ID** | 692115503 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](screenshot.png)

## What I learned today

We need two `await` with fetch because the first await waits for the HTTP response headers from the server, and the second await waits to parse the response body into JSON object. While waiting for API data, my page shows "Loading menu…". When the request fails, it shows a human‑readable error message for users.
## AI-use statement

I referenced online documentation and course lecture materials to complete Part B warm‑up bug fixes, Part C Tasks 1‑7 and Part D1 main.js TODO 1‑4. I debugged errors and tested every function using `npm run warmup`, `npm test`, `npm start`, `npm run slow` and `npm run broken`. For Part D2 Task 8 and TODO 5, I read the JSON structure from the weather API and implemented the weather display feature, and tested both normal and offline fallback behaviour.

