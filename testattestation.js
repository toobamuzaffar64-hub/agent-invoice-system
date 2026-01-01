const attestUsage = require("./src/invoice/attestUsage");

const usage = attestUsage(
  "ResearchAgent-01",
  "API_CALL_GEMINI",
  1200
);

console.log(usage);
