# Build A — Skills for Copilot Studio

> **Goal:** Create a Microsoft Copilot Studio agent that can generate Power Apps Canvas App YAML from a natural language description, using the `canvas-apps-ui-gen` skill pattern.

---

## Overview

In this build, you will:

1. Create a Power Automate flow that runs the YAML generation logic
2. Import the skill manifest into Copilot Studio
3. Configure the agent to respond to canvas app generation requests
4. Test the end-to-end flow
5. Note the agent endpoint for use in Build B

**Estimated time:** 2–3 hours

**Prerequisites:** All items in [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md) must be complete.

---

## Concepts: What is a Copilot Studio Skill?

A **Copilot Studio Skill** is a reusable capability that a Copilot Studio agent can invoke. Think of it as a plugin that extends what the agent can do.

The skill:
- Has a **manifest** (YAML file) that describes its capabilities
- Calls an **API endpoint** (in our case, a Power Automate flow)
- Is triggered by specific user messages via a **topic** in Copilot Studio

Reference: [Skills for Copilot Studio](https://microsoft.github.io/mcscatblog/posts/skills-for-copilot-studio/)

---

## Step 1: Create the Dataverse Table

Before anything else, ensure the `cr_appdefinition` table exists in Dataverse. This table stores the generated app definitions.

**If you haven't created it yet:**
1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Select your development environment
3. Click **Dataverse** → **Tables** → **+ New table**
4. Set:
   - **Display name:** `App Definition`
   - **Plural name:** `App Definitions`
5. Add columns as defined in [`code-apps/dataverse/schema.json`](../code-apps/dataverse/schema.json):
   - `cr_app_name` (Text, required, 200 chars) — primary name column
   - `cr_description` (Multi-line text, 2000 chars)
   - `cr_app_yaml` (Multi-line text, max length)
   - `cr_control_style` (Choice: Modern/Classic)
   - `cr_source` (Choice: GitHub Copilot Skill/Copilot Studio Agent/Manual)
   - `cr_is_deployed` (Yes/No, default: No)

---

## Step 2: Create the Power Automate Flow (Skill Backend)

The skill manifest points to a Power Automate flow. This flow:
1. Receives the user's description via HTTP
2. Uses AI Builder (GPT) to generate the Canvas App YAML
3. Saves the result to Dataverse
4. Returns the YAML in the HTTP response

### Create the flow

1. Go to [make.powerautomate.com](https://make.powerautomate.com)
2. Click **+ Create** → **Instant cloud flow**
3. Choose trigger: **When an HTTP request is received**
4. Click **Create**

### Configure the HTTP trigger

In the trigger, set the **Request Body JSON Schema**:
```json
{
  "type": "object",
  "properties": {
    "description": { "type": "string" },
    "controlStyle": { "type": "string" },
    "pasteTarget": { "type": "string" }
  },
  "required": ["description"]
}
```

### Add AI Builder action

1. Click **+ New step** → search for **AI Builder**
2. Select **Create text with GPT** (or **Summarize text** if GPT action is unavailable)
3. Set the **Prompt** to:
   ```
   You are an expert Power Apps Canvas App developer.
   
   Generate Power Apps Canvas App YAML for the following description:
   @{triggerBody()?['description']}
   
   Control style: @{triggerBody()?['controlStyle']}
   Paste target: @{triggerBody()?['pasteTarget']}
   
   Rules:
   - Use RGBA() for all colours, not hex
   - Control names use prefixes: lbl, btn, txt, gal, grp, img
   - All formula values must start with =
   - Generate valid, paste-ready Power Apps YAML
   ```

### Add Dataverse action

1. Click **+ New step** → search for **Dataverse**
2. Select **Add a new row**
3. Set:
   - **Table name:** `App Definitions` (cr_appdefinition)
   - **App Name:** `@{triggerBody()?['description']}` (first 100 chars)
   - **App YAML:** output from the AI Builder step
   - **Source:** `935000002` (Copilot Studio Agent option value)

### Add HTTP response action

1. Click **+ New step** → search for **Response**
2. Set:
   - **Status Code:** `200`
   - **Body:**
     ```json
     {
       "yaml": "@{outputs('Create_text_with_GPT')?['body/generatedText']}",
       "screenName": "GeneratedScreen",
       "controlCount": 10,
       "dataverseRecordId": "@{outputs('Add_a_new_row')?['body/cr_appdefinitionid']}",
       "pasteInstructions": "Open the YAML in VS Code, select all (Ctrl+A), copy (Ctrl+C), then right-click a screen in Power Apps Studio and select Paste code."
     }
     ```

### Save the flow and copy the HTTP URL

1. Click **Save**
2. In the trigger (**When an HTTP request is received**), copy the **HTTP POST URL**
3. Keep this URL — you need it in the next step

---

## Step 3: Update the Skill Manifest

Open `copilot-studio/skills/canvas-ui-generator/manifest.yaml` and replace `REPLACE_WITH_YOUR_FLOW_URL` with the HTTP POST URL from Step 2.

```yaml
endpointBaseUrl: https://prod-XX.XXXX.logic.azure.com:443/workflows/[your-flow-id]/triggers/manual/paths/invoke?[...]
```

---

## Step 4: Create the Copilot Studio Agent

1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)
2. Click **Create** → **New agent**
3. Set:
   - **Name:** `Canvas App Generator`
   - **Description:** `I can generate Power Apps Canvas App YAML from your descriptions`
   - **Instructions:** `You are an expert Power Apps developer. Help users generate Canvas App YAML from descriptions, list their saved app definitions, and provide guidance on Power Apps development.`
4. Click **Create**

---

## Step 5: Import the Skill

1. In your agent, click **Topics** in the left navigation
2. Click **+ Add** → **From skill**
3. If prompted for a skill manifest URL or file upload, upload `copilot-studio/skills/canvas-ui-generator/manifest.yaml`
4. Follow the import wizard:
   - **Authentication:** Select **No authentication** for development
   - Review the generated action
5. Click **Save**

> **Note:** Copilot Studio may create a topic called "Generate Canvas App YAML" automatically. Review it and add trigger phrases in Step 6.

---

## Step 6: Add Trigger Phrases

1. Find the topic created by the skill import (or the "Conversation Start" topic)
2. Edit it to add trigger phrases in the **Trigger** node:
   - "Generate a Canvas App for me"
   - "Create a Power Apps screen"
   - "Build a Canvas App from my description"
   - "Generate YAML for Power Apps"
   - "I need a Canvas App"
   - "Make me a Canvas App"
3. Add a question node asking: "Please describe the Canvas App screen you want to generate."
4. Store the answer in a variable: `varDescription`
5. Add a **Skill action** node calling `GenerateCanvasAppYaml` with `varDescription` as the description
6. Add a **Message** node to display the response: `I've generated your Canvas App! The YAML is saved. Here's a preview: {Topic.yaml}`

---

## Step 7: Test the Agent

1. In Copilot Studio, click the **Test** button (chat icon, top right)
2. Type: `Generate a Canvas App for me`
3. When asked for a description, type: `A contact list screen with a search bar and a gallery of contacts showing name, email, and phone number.`
4. Verify:
   - The agent responds with a YAML preview or confirmation
   - A new record appears in Dataverse → Tables → App Definitions

---

## Step 8: Get the Agent Endpoint

You need the agent's endpoint URL for Build B (Canvas App integration).

1. In Copilot Studio, go to **Settings** → **Channels** → **Direct Line**
2. Click **Connect**
3. Copy the **Token Endpoint** URL (format: `https://[agent-id].api.powerva.microsoft.com/powervirtualagents/...`)
4. Save this URL — you'll use it in [`canvas-apps/src/SampleApp.yaml`](../canvas-apps/src/SampleApp.yaml)

---

## Troubleshooting

| Problem | Solution |
|---------|---------|
| AI Builder action not available | Check that your Power Platform environment has AI Builder credits. In Power Platform Admin Center → your environment → Resources → AI Builder. |
| Flow fails with 400 error | Check the request body JSON schema in the HTTP trigger. Ensure `description` is in the request. |
| Dataverse action fails | Ensure the `cr_appdefinition` table exists in the same environment as the flow, and the flow's connection has permission to create records. |
| Skill import fails | Ensure the manifest YAML is valid. Check `copilot-studio/skills/canvas-ui-generator/manifest.yaml` for syntax errors. |
| Agent doesn't trigger | Check trigger phrases are saved. Restart the test panel (Ctrl+F5 in Copilot Studio). |

---

## Next Steps

- **Build B (Canvas App):** [`docs/04-canvas-apps.md`](./04-canvas-apps.md)
- **Build C (Code App):** [`docs/05-code-apps-dataverse.md`](./05-code-apps-dataverse.md)

---

## References

- [Skills for Copilot Studio](https://microsoft.github.io/mcscatblog/posts/skills-for-copilot-studio/)
- [Connect Code Apps to Copilot Studio](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio)
- [AI Builder in Power Automate](https://learn.microsoft.com/en-us/ai-builder/use-in-flow-overview)
- [Copilot Studio Topics](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-create-edit-topics)
