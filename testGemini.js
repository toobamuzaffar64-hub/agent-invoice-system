const attestUsage = require("./src/invoice/attestUsage");
const geminiReasoner = require("./src/ai/geminiReasoner");

const usage = attestUsage(
  "ResearchAgent-01",
  "API_CALL_GEMINI",
  1200
);

const decision = geminiReasoner(usage);

console.log("USAGE:", usage);
console.log("GEMINI DECISION:", decision);
