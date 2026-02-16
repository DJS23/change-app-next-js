// download-results.mjs
// Usage: node download-results.mjs <output_file_id> [results.jsonl]

import fs from "node:fs";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const OUTPUT_FILE_ID = process.argv[2];
const DEST = process.argv[3] ?? "results.jsonl";
if (!OUTPUT_FILE_ID) { console.error("Usage: node download-results.mjs <output_file_id> [results.jsonl]"); process.exit(1); }


async function main() {
  const res = await client.files.content(OUTPUT_FILE_ID); // Response-like object (Web Streams)
  const ab = await res.arrayBuffer();                      // get bytes as ArrayBuffer
  fs.writeFileSync(DEST, Buffer.from(ab));                 // write to disk
  console.log(`Saved ${DEST}`);
}
main();