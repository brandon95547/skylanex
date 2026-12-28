// roadmap.mjs — where each product is, for every page that says so. Written by `npm run roadmap`.
import fs from "node:fs";

const { products, updates, releases } = JSON.parse(
  fs.readFileSync(new URL("./data/roadmap.json", import.meta.url), "utf8")
);
export { products, updates, releases };

/** "planned", "in progress", "launched", or nothing for a product that isn't on the roadmap. */
export const statusOf = (name) => products.find((p) => p.name === name)?.status;
