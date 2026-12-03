// 953261 Lab 3 — talking to the API with fetch, async and await.
// These functions run in the browser (public/main.js imports them) AND in Node (npm test).
// base is "" in the browser (same server), and "http://localhost:<port>" in the tests.
// Rule: use await, not .then().

// Task 1 — fetch a URL and return the parsed JSON.
//   If the server answers with an error status (404, 500…), throw new Error(`HTTP ${status}`).
//   Hint: two awaits. res.ok is false for 404 and 500.
export async function getJSON(url) {
  const res = await fetch(url);                              // await #1: wait for the response headers
  if (!res.ok) throw new Error(`HTTP ${res.status}`);        // fetch does not throw for 404 / 500
  return await res.json();                                   // await #2: wait for the body to be read and parsed
}

// Task 2 — all menu items: GET /api/menu
//   Hint: one line that uses getJSON and a template literal: `${base}/api/menu`
export async function getMenu(base = "") {
  return await getJSON(`${base}/api/menu`);
}

// Task 3 — one item: GET /api/menu/<id>   (an unknown id throws "HTTP 404")
export async function getItem(id, base = "") {
  return await getJSON(`${base}/api/menu/${id}`);
}

// Task 4 — the shop (GET /api/shop) AND the menu, fetched at the same time with Promise.all.
//   Returns { shop, menu }
export async function getPageData(base = "") {
  // start both requests first, then wait once: the two run at the same time
  const [shop, menu] = await Promise.all([
    getJSON(`${base}/api/shop`),
    getJSON(`${base}/api/menu`),
  ]);
  return { shop, menu };
}

// Task 8 (Part D, solo) — current weather in Chiang Mai from the public Open-Meteo API.
//   Returns { temperature, humidity, time }   — look at the JSON in your browser first!
export const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=18.79&longitude=98.98" +
  "&current=temperature_2m,relative_humidity_2m&timezone=Asia%2FBangkok";

export async function getWeather() {
  // TODO Task 8
  const data = await getJSON(WEATHER_URL);
  const { temperature_2m, relative_humidity_2m, time } = data.current;
  return {
    temperature: temperature_2m,
    humidity: relative_humidity_2m,
    time
  };

}
