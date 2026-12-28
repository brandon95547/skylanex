// roadmap.mjs — brings in what is planned, in progress and released (`npm run roadmap`).
//
// Wheelhouse, on the owner's Mac, is where launches are planned, so it is the one place that
// says where each product is. It answers with only what is meant to be public: products that
// have a roadmap line, and versions that are out. The answer is committed as
// src/data/roadmap.json, so the site builds anywhere and a change to it can be read first.

import fs from "node:fs";

const url = `${process.env.WHEELHOUSE_URL || "http://127.0.0.1:4000"}/api/control/roadmap`;
const file = new URL("../src/data/roadmap.json", import.meta.url);

try {
  const reply = await fetch(url);
  if (!reply.ok) throw new Error(`It answered ${reply.status}`);
  const { products, updates, releases } = await reply.json();
  if (!products?.length) throw new Error("It has no products on the roadmap");
  fs.writeFileSync(file, JSON.stringify({ products, updates, releases }, null, 2) + "\n");
  console.log(`${products.length} products, ${releases.length} releases. Now run npm run build.`);
} catch (error) {
  console.error(`The roadmap was not updated. Is Wheelhouse running? ${error.message}`);
  process.exitCode = 1;
}
