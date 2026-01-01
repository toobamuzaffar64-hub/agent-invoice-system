const attestUsage = require("./invoice/attestUsage");
const createInvoice = require("./invoice/createInvoice");
const geminiReasoner = require("./ai/geminiReasoner");

function runAgentInvoice(agent, action, unitsUsed) {
  const usage = attestUsage(agent, action, unitsUsed);
  const decision = geminiReasoner(usage);

  if (!decision.approved) {
    return {
      status: "REJECTED",
      reason: decision.reason
    };
  }

  const invoice = createInvoice(
    agent,
    action,
    decision.amountUSDC
  );

  return {
    status: "INVOICED",
    usage,
    decision,
    invoice
  };
}

module.exports = runAgentInvoice;
