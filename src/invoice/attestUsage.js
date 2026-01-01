function attestUsage(agentName, action, unitsUsed) {
  return {
    agent: agentName,
    action: action,
    unitsUsed: unitsUsed,
    timestamp: new Date().toISOString(),
    attestationId: "ATT-" + Date.now()
  };
}

module.exports = attestUsage;
