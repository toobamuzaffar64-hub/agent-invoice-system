function createInvoice(agentName, action, amountUSDC) {
  return {
    invoiceId: "INV-" + Date.now(),
    agent: agentName,
    action: action,
    amountUSDC: amountUSDC,
    timestamp: new Date().toISOString(),
    status: "UNPAID"
  };
}

module.exports = createInvoice;
