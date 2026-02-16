// get-batch.mjs
// Usage: node get-batch.mjs <batch_id>
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const BATCH_ID = process.argv[2];
if (!BATCH_ID) { console.error("Usage: node get-batch.mjs <batch_id>"); process.exit(1); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  while (true) {
    const b = await client.batches.retrieve(BATCH_ID);
    console.log(new Date().toISOString(), "status:", b.status);
    if (["completed", "failed", "cancelled", "expired"].includes(b.status)) {
      console.log("final status:", b.status);
      if (b.output_file_id) console.log("output_file_id:", b.output_file_id);
      if (b.error_file_id) console.log("error_file_id:", b.error_file_id);
      break;
    }
    await sleep(5000);
  }
}
main();