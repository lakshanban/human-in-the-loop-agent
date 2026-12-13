
import { createTool } from "@mastra/core/tools";
import { z } from "zod";

export const itineraryApprovalTool = createTool({
  id: "request-itinerary-approval",

  description: `
    Presents a proposed travel itinerary to the human for review.

    Call this tool after the itinerary has been generated.

    The human can approve the itinerary or reject it with feedback.
    If rejected, use the feedback to request a revised itinerary.
  `,

  inputSchema: z.object({
    itinerary: z.string().describe("The proposed travel itinerary"),
  }),

  outputSchema: z.object({
    approved: z.boolean(),
    feedback: z.string(),
  }),

  suspendSchema: z.object({
    message: z.string(),
    itinerary: z.string(),
  }),

  resumeSchema: z.object({
    approved: z.boolean(),
    feedback: z.string(),
  }),

  execute: async ({ itinerary }, context) => {
    const { resumeData, suspend } = context?.agent ?? {};

    // First execution: pause and request human input.
    if (resumeData === undefined) {
      if (!suspend) {
        throw new Error("Agent suspension is unavailable.");
      }

      return await suspend({
        message: "Please review the proposed itinerary.",
        itinerary,
      });
    }

    // Resumed execution: return the human's decision.
    return {
      approved: resumeData.approved,
      feedback: resumeData.feedback,
    };
  },
});

