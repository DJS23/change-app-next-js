// make-batch-jsonl.mjs
// Usage: node make-batch-jsonl.mjs inputs.csv batch.jsonl
import fs from "node:fs";
import { parse } from "csv-parse/sync";

const INPUT_CSV = process.argv[2] ?? "inputs.csv";
const OUTPUT_JSONL = process.argv[3] ?? "batch.jsonl";

// --- Edit these to mirror your Playground exactly ---
const SYSTEM_MSG = `
You work for Change.org. Your role is to write a prompt for an AI to create the best possible image possible for a given petition. You only return the prompt and nothing else. The prompt should be clear that there should be no text on the image. The prompt should ensure that the image will not have too many elements and be very easy to read and understand for viewers.
`.trim();

const USER_TEMPLATE = (issue_prompt, personal_story) => `
This is the petition issue: ${issue_prompt}.
This is the user's personal story: ${personal_story}.
After writing the prompt, immediately generate the image using the image_generation tool. Use the generated prompt for image generation.
`.trim();

// Match your Playground knobs (optional)
const TEMPERATURE = 1.0;
const TOP_P = 1.0;
// ----------------------------------------------------

const csvText = fs.readFileSync(INPUT_CSV, "utf8");
const rows = parse(csvText, { columns: true, skip_empty_lines: true });

const out = fs.createWriteStream(OUTPUT_JSONL, { encoding: "utf8" });

rows.forEach((row, idx) => {
  const customId = row.custom_id?.toString() || `row-${String(idx + 1).padStart(5, "0")}`;
  const issue = (row.issue_prompt ?? "").toString();
  const story = (row.personal_story ?? "").toString();

  // One JSON object per line for /v1/responses
  const req = {
    custom_id: customId,
    method: "POST",
    url: "/v1/responses",
    body: {
      model: "gpt-4.1",                 // <-- controller model (keeps your current setup)
      temperature: TEMPERATURE,         // optional; mirrors Playground
      top_p: TOP_P,                     // optional; mirrors Playground

      // The model first writes a prompt (as assistant text), then calls the tool with it
      input: [
        { role: "system", content: SYSTEM_MSG },
        { role: "user", content: USER_TEMPLATE(issue, story) }
      ],

      // Expose the image tool (model will call it with the prompt it just authored)
      tools: [
        {
          type: "image_generation",
          // You can set defaults here if you want them applied to every call:
          size: "1536x1024",
          quality: "medium",
          background: "opaque"
        }
      ],

      // Let the model decide when to call the tool
      tool_choice: "auto",

      // Including both text and image in the output channel is fine for this pattern
      // (the assistant might emit the written prompt before/alongside the image)
      //modalities: ["text", "image"]
    }
  };

  out.write(JSON.stringify(req) + "\n");
});

out.end(() => {
  console.log(`Wrote JSONL with ${rows.length} requests to ${OUTPUT_JSONL}`);
});