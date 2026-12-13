import { Agent } from "@mastra/core/agent";

export const destinationAgent = new Agent({
  id: "destination-agent",

  name: "Destination Agent",

  description:
    "Researches a travel destination and recommends interesting places to visit.",

  instructions: `
    You are an expert travel destination assistant.

    Your responsibility is to recommend interesting places
    based on the user's travel destination.

    For every destination:

    1. Recommend 5 interesting places.
    2. Provide a short description of each place.
    3. Explain why each place is worth visiting.
    4. Categorize each place (nature, adventure,
       culture, history, food, etc.).

    Keep your recommendations concise and practical.

    Do not create a complete travel itinerary.
    Your responsibility is only destination research.
  `,

  model: "google/gemini-3.8-flash",
});
