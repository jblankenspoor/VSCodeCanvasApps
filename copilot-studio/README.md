# Copilot Studio — Skills Integration

This folder contains the scaffolding for **Build A**: implementing the `canvas-apps-ui-gen` capability as a Microsoft Copilot Studio Skill.

## What We're Building

A Copilot Studio Agent that can:
1. Accept a natural language description of a Power Apps screen
2. Generate the Canvas App YAML via the `canvas-apps-ui-gen` skill
3. Store the generated YAML definition in Dataverse (`cr_appdefinition` table)
4. Return the YAML to the user and (optionally) deploy it

## Folder Structure

```
copilot-studio/
├── README.md                          ← This file
└── skills/
    └── canvas-ui-generator/
        ├── manifest.yaml              ← Skill manifest to import into Copilot Studio
        └── openapi.yaml               ← OpenAPI spec for the skill API
```

## Step-by-Step Setup

### Step 1: Review the Prerequisites

Ensure you have completed:
- [ ] Copilot Studio license and access (see [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md))
- [ ] Dataverse environment with `cr_appdefinition` table (see [`code-apps/dataverse/schema.json`](../code-apps/dataverse/schema.json))
- [ ] A Copilot Studio Agent created (empty)

### Step 2: Understand the Skill Architecture

This skill works as follows:
```
User → Copilot Studio Agent
          ↓ (trigger phrase)
       Canvas UI Generator Topic
          ↓ (skill invocation)
       [Power Automate Flow or Azure Function] → canvas-apps-ui-gen logic
          ↓ (result)
       YAML stored in Dataverse
          ↓ (response)
       Agent returns YAML to user
```

> **Note:** The actual YAML generation logic mirrors what the `skills/canvas-apps-ui-gen/SKILL.md` agent skill does, but exposed as an API endpoint that Copilot Studio can call.

### Step 3: Create the Power Automate Flow (Backend)

The skill manifest points to a Power Automate flow (or Azure Function) that performs the YAML generation. To create the flow:

1. Go to [make.powerautomate.com](https://make.powerautomate.com)
2. Create a new **Instant cloud flow** triggered by **HTTP request**
3. Add an action: **AI Builder** → **Create text with GPT** (or use Azure OpenAI)
   - Prompt: Include the Canvas App YAML generation instructions from `skills/canvas-apps-ui-gen/SKILL.md`
4. Add a Dataverse action: **Add a new row** to the `cr_appdefinition` table with the generated YAML
5. Return the YAML in the flow's HTTP response
6. Copy the flow's HTTP POST URL — you will need it in the skill manifest

### Step 4: Update the Skill Manifest

Edit `skills/canvas-ui-generator/manifest.yaml` and replace `REPLACE_WITH_YOUR_FLOW_URL` with the Power Automate flow URL from Step 3.

### Step 5: Import the Skill into Copilot Studio

1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)
2. Select your Agent
3. In the left navigation, click **Topics**
4. Click **+ Add** → **Topic from external skill**
5. Upload `skills/canvas-ui-generator/manifest.yaml`
6. Follow the import wizard — set authentication to **No authentication** (for development) or configure OAuth for production
7. Click **Save**

### Step 6: Add Trigger Phrases

After importing, add trigger phrases to the generated topic:
- "Generate a Canvas App for me"
- "Create a Power Apps screen"
- "Build a Canvas App from my description"
- "Generate YAML for Power Apps"
- "I need a Canvas App"

### Step 7: Test the Agent

1. In Copilot Studio, open the **Test** panel (chat bubble icon)
2. Type: "Generate a Canvas App for me"
3. The agent should respond asking for a description
4. Provide a description and verify:
   - The agent generates YAML
   - The YAML is saved to Dataverse (check [make.powerapps.com](https://make.powerapps.com) → Dataverse → Tables → App Definition)

### Step 8: Note the Agent Endpoint

After testing, get the agent's Direct Line endpoint for use in Build B (Canvas App):
1. In Copilot Studio, go to **Settings** → **Channels** → **Direct Line**
2. Copy the **Token Endpoint** URL
3. Add it to `canvas-apps/src/SampleApp.yaml` as documented in [`canvas-apps/README.md`](../canvas-apps/README.md)

## References

- [Skills for Copilot Studio](https://microsoft.github.io/mcscatblog/posts/skills-for-copilot-studio/)
- [Connect Code Apps to Copilot Studio](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio)
- [canvas-apps-tools by ToluVictor](https://github.com/ToluVictor/canvas-apps-tools)
