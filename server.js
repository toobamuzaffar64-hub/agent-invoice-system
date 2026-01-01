const express = require("express");
const runAgentInvoice = require("./src/runAgentInvoice");

const app = express();
app.use(express.json());

app.post("/invoice", (req, res) => {
  const { agent, action, unitsUsed } = req.body;

  const result = runAgentInvoice(agent, action, unitsUsed);
  res.json(result);
});

app.listen(3000, () => {
  console.log("AgentInvoice server running on port 3000");
});
