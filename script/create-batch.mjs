// create-batch.mjs
// Usage: node create-batch.mjs batch.jsonl
import fs from "node:fs";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const INPUT_JSONL = process.argv[2] ?? "batch.jsonl";
const COMPLETION_WINDOW = "24h"; // required

async function main() {
  const fileResp = await client.files.create({
    file: fs.createReadStream(INPUT_JSONL),
    purpose: "batch",
  });
  console.log("Uploaded file id:", fileResp.id);

  const batch = await client.batches.create({
    input_file_id: fileResp.id,
    endpoint: "/v1/responses",
    completion_window: COMPLETION_WINDOW,
    // webhook_url: "https://your-app.com/openai/batch",
    // webhook_secret: "whsec_..."
  });

  console.log("Batch created:", batch.id);
  console.log("Status:", batch.status);
  console.log("Next: node ./script/get-batch.mjs", batch.id);
}
main().catch((e) => { console.error(e); process.exit(1); });