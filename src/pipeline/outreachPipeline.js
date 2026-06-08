const { logStage } = require("../utils/logger");

async function runPipeline(domain) {
  console.log("\n=================================");
  console.log(" OUTREACH ENGINE ");
  console.log("=================================\n");

  console.log(`Input Domain: ${domain}`);

  logStage("Stage 1 - Ocean.io");
  console.log("Waiting for Ocean integration...");

  logStage("Stage 2 - Prospeo");
  console.log("Waiting for Prospeo integration...");

  logStage("Stage 3 - EazyReach");
  console.log("Waiting for EazyReach integration...");

  logStage("Stage 4 - Brevo");
  console.log("Waiting for Brevo integration...");
}

module.exports = { runPipeline };