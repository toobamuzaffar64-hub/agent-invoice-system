// sdk/agentInvoice.js

let invoices = [];

function createInvoice({ agentId, payerId, amountUSD, usage }) {
  const invoice = {
    invoiceId: invoices.length + 1,
    agentId,
    payerId,
    amountUSD,
    usage,
    status: "UNPAID",
    createdAt: new Date().toISOString()
  };

  invoices.push(invoice);
  return invoice;
}

function listInvoices() {
  return invoices;
}

module.exports = {
  createInvoice,
  listInvoices
};
