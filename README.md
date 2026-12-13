# Travel Planner Agent ✈️

An AI-powered multi-agent travel planning system built with **TypeScript, Mastra, and Google Gemini**.

The project demonstrates how multiple specialized AI agents can collaborate through an orchestrator to research destinations, generate travel itineraries, and incorporate human feedback through a Human-in-the-Loop (HITL) approval process.

## 🚀 Overview

Travel Planner Agent uses a multi-agent architecture where each agent has a specific responsibility.

Instead of relying on a single LLM to handle the entire task, an Orchestrator Agent coordinates specialized agents and manages the planning process.

The system can:

- Research travel destinations and recommend attractions.
- Generate personalized day-by-day travel itineraries.
- Consider travel duration, budget, and user preferences.
- Request human approval before finalizing an itinerary.
- Use human feedback to revise rejected itineraries.

## 🏗️ Architecture

```text
                  User Request
                       |
                       v
              Orchestrator Agent
                       |
              +--------+--------+
              |                 |
              v                 v
       Destination Agent   Itinerary Agent
              |                 |
              v                 |
       Place Recommendations --+
                                |
                                v
                       Proposed Itinerary
                                |
                                v
                       HITL Approval Tool
                                |
                         Human Review
                                |
                    +-----------+-----------+
                    |                       |
                  Approve                 Reject
                    |                       |
                    v                       v
              Final Itinerary       Human Feedback
                                            |
                                            v
                                    Itinerary Agent
                                            |
                                            v
                                     Revised Plan
```

### Agents

| Agent | Responsibility |
|---|---|
| Orchestrator Agent | Coordinates specialist agents and manages the planning and approval process. |
| Destination Agent | Researches destinations and recommends attractions. |
| Itinerary Agent | Creates practical day-by-day travel plans based on user requirements. |

### Human-in-the-Loop

The project demonstrates HITL using Mastra's agent suspension and resumption capabilities.

The Orchestrator invokes an approval tool after generating an itinerary.

The approval tool:

1. Presents the proposed itinerary for human review.
2. Suspends execution while waiting for a decision.
3. Receives approval or rejection with feedback.
4. Returns the human's decision to the Orchestrator.

If rejected, the Orchestrator delegates the revision to the Itinerary Agent and requests approval again.

This keeps the human in control of the final decision.

## 🛠️ Technology Stack

- **TypeScript** – Application development
- **Node.js** – Runtime environment
- **Mastra** – Agent orchestration and HITL capabilities
- **Google Gemini** – LLM powering the agents
- **Zod** – Schema validation
- **AI SDK** – AI model integration
- **tsx** – TypeScript development execution

## 📁 Project Structure

```text
travel-planner-agent/
│
├── src/
│   ├── agents/
│   │   ├── destination-agent.ts
│   │   ├── itinerary-agent.ts
│   │   └── orchestrator-agent.ts
│   │
│   ├── tools/
│   │   └── itinerary-approval-tool.ts
│   │
│   ├── workflows/
│   │   └── travel-planning-workflow.ts
│   │
│   └── index.ts
│
├── .env
├── .gitignore
├── package.json
└── tsconfig.json
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/travel-planner-agent.git

cd travel-planner-agent
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
GOOGLE_API_KEY=your_google_api_key
```

Get a Google API key from [Google AI Studio](https://aistudio.google.com/apikey).

### 4. Run the application

```bash
npm run dev
```

The application starts the Orchestrator Agent, which coordinates destination research, itinerary generation, and human approval.

### 5. Build the project

```bash
npm run build
```

## 💡 Example Request

```text
Plan a 3-day trip to Ella, Sri Lanka.

Total budget: $300.

Travel preferences:
- Nature
- Hiking
- Sightseeing
- Local food
```

The system researches Ella, generates a proposed itinerary, and asks the human to review it.

The human can approve the itinerary or reject it with feedback for another revision.

## 🧠 Concepts Demonstrated

This project is a hands-on exploration of the following Agentic AI concepts:

- Multi-Agent Systems
- Orchestrator / Specialist Agent Pattern
- Agent Delegation
- Tool Calling
- Human-in-the-Loop (HITL)
- Agent Suspension and Resumption
- Structured Input and Output Validation
- Multi-Step AI Workflows

## 🔮 Future Improvements

Potential extensions include:

- Integrate real-time destination and weather APIs.
- Add hotel and flight recommendations.
- Introduce persistent storage for suspended agent runs.
- Build a React-based user interface for itinerary reviews.
- Add a configurable human approval and revision process.
- Introduce additional specialist agents for accommodation, transportation, and budgeting.

## 🎯 Project Goal

The primary goal of this project is to explore practical Agentic AI development using Mastra and TypeScript, with a particular focus on multi-agent collaboration, orchestration, and human oversight.

---

**Built as a hands-on learning project exploring Multi-Agent Systems and Human-in-the-Loop AI.**
