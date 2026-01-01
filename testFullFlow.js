const runAgentInvoice = require("./src/runAgentInvoice");

const result = runAgentInvoice(
  "ResearchAgent-01",
  "API_CALL_GEMINI",
  1200
);

console.log(JSON.stringify(result, null, 2));
