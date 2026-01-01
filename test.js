// test.js

const { createInvoice, listInvoices } = require("./sdk/agentInvoice");

const invoice1 = createInvoice({
  agentId: "agent-ai-001",
  payerId: "user-123",
  amountUSD: 5,
  usage: "API call"
});

console.log("Invoice created:", invoice1);
console.log("All invoices:", listInvoices());
