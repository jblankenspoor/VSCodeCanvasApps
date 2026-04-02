# Overview — VSCodeCanvasApps

> **Start here** to understand the architecture and goals of this project before diving into the individual builds.

---

## The Goal

This project demonstrates **three different ways to build a Power Apps application** that manages Canvas App definitions. By building the same application three different ways, you can compare:

- How much code/configuration each approach requires
- How easy each approach is to maintain
- How well each approach integrates with AI tools (GitHub Copilot, Copilot Studio)
- Which approach is best suited for different team skill sets

---

## The Application

All three builds implement a simple **App Definition Manager** — an application that:

1. **Lists** Canvas App definitions stored in Dataverse
2. **Creates** new app definitions (with a name, description, and YAML content)
3. **Edits** existing definitions
4. **Deletes** definitions
5. **Integrates** with a Copilot Studio AI agent to generate YAML from descriptions

The Dataverse table (`cr_appdefinition`) is shared across all three builds — they all read from and write to the same data.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Microsoft Power Platform                   │
│                                                               │
│  ┌─────────────────┐    ┌───────────────┐  ┌─────────────┐  │
│  │  Build A         │    │   Build B      │  │  Build C    │  │
│  │  Copilot Studio  │    │   Canvas App   │  │  Code App   │  │
│  │  Agent + Skill   │    │   (YAML-based) │  │  (HTML/JS)  │  │
│  └────────┬─────────┘    └───────┬───────┘  └──────┬──────┘  │
│           │                      │                  │         │
│           └──────────────────────┴──────────────────┘         │
│                                  │                             │
│                    ┌─────────────▼─────────────┐              │
│                    │        Dataverse            │              │
│                    │   cr_appdefinition table    │              │
│                    └─────────────────────────────┘              │
└─────────────────────────────────────────────────────────────┘

Developer Tools:
  VS Code + GitHub Copilot  ──► Build B (canvas-apps-ui-gen skill)
  VS Code + GitHub Copilot  ──► Build C (inline code generation)
  Copilot Studio Designer   ──► Build A (skill import + topic authoring)
```

---

## The Three Builds

### Build A — Copilot Studio Agent with Skills

**Folder:** `copilot-studio/`

**What it is:** A Microsoft Copilot Studio conversational agent that has a custom **skill** allowing it to generate Canvas App YAML from a natural language description.

**Technology stack:**
- Microsoft Copilot Studio (the visual agent builder)
- Power Automate (as the skill's backend — runs the YAML generation logic)
- Dataverse (stores generated app definitions)
- The `canvas-apps-ui-gen` skill logic from [ToluVictor/canvas-apps-tools](https://github.com/ToluVictor/canvas-apps-tools)

**How users interact:** Users chat with the agent (in Microsoft Teams, a web page, or inside the Canvas App from Build B) and ask it to generate, list, or modify app definitions.

**Best for:** Non-developers and business users who prefer a conversational interface.

---

### Build B — Canvas App via VS Code

**Folder:** `canvas-apps/`

**What it is:** A Power Apps Canvas App (low-code, YAML-based) that provides a visual interface for managing app definitions, with an embedded Copilot Studio chat panel for AI assistance.

**Technology stack:**
- Power Apps Studio (the canvas app visual editor)
- Power Apps YAML format (`.yaml` files that define controls and screens)
- GitHub Copilot + `canvas-apps-ui-gen` skill (for generating the YAML in VS Code)
- Dataverse (data source)

**How users interact:** A traditional Power Apps interface — forms, galleries, buttons — plus a chat panel powered by the Copilot Studio agent.

**Best for:** Power Platform developers comfortable with low-code and Power Fx.

---

### Build C — Power Apps Code App

**Folder:** `code-apps/`

**What it is:** A Power Apps Code App — a full HTML/CSS/JavaScript web application that runs inside the Power Apps runtime, accessing Dataverse via the `PowerAppsCodeAppsContext` API.

**Technology stack:**
- HTML5, vanilla JavaScript (no framework)
- Power Apps Code Apps runtime
- `PowerAppsCodeAppsContext` API for Dataverse access
- PAC CLI for deployment
- GitHub Copilot (inline code generation in VS Code)

**How users interact:** A standard web app UI inside Power Apps — same functionality as Build B but implemented in code.

**Best for:** Professional developers who prefer full code control over low-code tools.

---

## Data Flow

```
User request                    → Copilot Studio Agent (Build A)
                                    ↓
                                Power Automate Flow
                                    ↓ (calls canvas-apps-ui-gen logic)
                                YAML generated
                                    ↓
                                Dataverse: cr_appdefinition record created
                                    ↓
Canvas App (Build B) or Code App (Build C) displays the new record
```

---

## Development Workflow

The intended development order is:

1. **Setup** — Complete [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md)
2. **Build A** — Set up the Copilot Studio agent and skill first (it's the AI backend for the other builds)
3. **Build B** — Build the Canvas App, connect it to the Copilot Studio agent
4. **Build C** — Build the Code App, compare with the Canvas App
5. **Compare** — Review [`docs/06-comparison.md`](./06-comparison.md)

You can also build them in any order — they are independent.

---

## Key Technologies Explained

### Power Apps Canvas Apps
Low-code applications built visually in Power Apps Studio. Defined as YAML (screens, controls, properties). Connect to hundreds of data sources via connectors. Use Power Fx for formulas.

### Power Apps Code Apps
A newer approach where you write a standard web app (HTML/JS/TS) that runs inside the Power Apps runtime. Access to all Power Platform capabilities (Dataverse, connectors) via the `PowerAppsCodeAppsContext` JavaScript API.

### Microsoft Copilot Studio
A tool for building conversational AI agents (chatbots) without writing code. Agents can call external skills (APIs), Power Automate flows, and Dataverse directly.

### Dataverse
Microsoft's cloud database that underpins all Power Platform products. Strongly typed tables, relationships, security roles, and business rules. Accessible from Canvas Apps, Code Apps, Power Automate, Copilot Studio, and directly via OData API.

### GitHub Copilot Agent Skills
Skills defined in `SKILL.md` files that GitHub Copilot can invoke in agent mode. The `canvas-apps-ui-gen` skill in this repository generates Canvas App YAML from descriptions.

---

## Next Steps

- **Complete setup:** [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md)
- **Detailed environment setup:** [`docs/02-prerequisites.md`](./02-prerequisites.md)
- **Build A guide:** [`docs/03-skills-copilot-studio.md`](./03-skills-copilot-studio.md)
- **Build B guide:** [`docs/04-canvas-apps.md`](./04-canvas-apps.md)
- **Build C guide:** [`docs/05-code-apps-dataverse.md`](./05-code-apps-dataverse.md)
