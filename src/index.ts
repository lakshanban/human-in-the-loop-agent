
import "dotenv/config";

import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { orchestratorAgent } from "./agents/orchestrator-agent.js";

async function askHumanForApproval(payload: {
  message: string;
  itinerary: string;
}) {
  console.log("\n========== HUMAN APPROVAL REQUIRED ==========\n");

  console.log(payload.message);

  console.log("\n========== PROPOSED ITINERARY ==========\n");

  console.log(payload.itinerary);

  const terminal = createInterface({
    input: stdin,
    output: stdout,
  });

  const answer = await terminal.question(
    "\nApprove this itinerary? (yes/no): "
  );

  let feedback = "";

  const approved = answer.trim().toLowerCase() === "yes";

  if (!approved) {
    feedback = await terminal.question(
      "What should be changed? "
    );
  }

  terminal.close();

  return {
    approved,
    feedback,
  };
}

async function main() {
  console.log("\nStarting Travel Planner Orchestrator...\n");

  let result = await orchestratorAgent.generate(`
    Plan a 3-day trip to Ella, Sri Lanka.

    Total budget: $300.

    Travel preferences:
    - Nature
    - Hiking
    - Sightseeing
    - Local food

    Research the destination, create an itinerary,
    and submit it for human approval.
  `);

  // Handle approval and revision suspensions.
  while (result.finishReason === "suspended") {
    const payload = result.suspendPayload?.suspendPayload as
      | { message: string; itinerary: string }
      | undefined;

    if (!payload) {
      throw new Error("Approval request payload was not returned.");
    }

    const decision = await askHumanForApproval(payload);

    result = await orchestratorAgent.resumeGenerate(
      decision,
      {
        runId: result.runId!,
      }
    );
  }

  console.log("\n========== ORCHESTRATOR RESPONSE ==========\n");
  console.log(result.text);
}

main().catch(console.error);
