---
applyTo: "copilot-studio/**"
---

# Copilot Studio Development Instructions

## What You Are Working On

You are working on **Build A** of the VSCodeCanvasApps project: a Microsoft Copilot Studio Agent that exposes the `canvas-apps-ui-gen` capability as a Copilot Studio Skill.

## What is a Copilot Studio Skill?

A Copilot Studio Skill is a reusable capability that a Copilot Studio Agent can invoke. Skills are defined by:
- A **skill manifest** (YAML or JSON describing the skill's capabilities)
- An **OpenAPI spec** (describing the API the skill calls, if any)
- **Topic definitions** in Copilot Studio that trigger the skill

Reference: [Skills for Copilot Studio](https://microsoft.github.io/mcscatblog/posts/skills-for-copilot-studio/)

## Project Structure

```
copilot-studio/
├── README.md                           ← Human-readable guide
└── skills/
    └── canvas-ui-generator/
        ├── manifest.yaml               ← Skill manifest (import this into Copilot Studio)
        └── openapi.yaml                ← OpenAPI spec for the skill's API
```

## Skill Manifest Format

Copilot Studio skill manifests follow this structure:
```yaml
name: skill-name
displayName: Human-Readable Name
version: "1.0"
description: What this skill does
iconUrl: https://example.com/icon.png
endpointBaseUrl: https://your-api-endpoint.com
endpoints:
  - name: ActionName
    description: What this action does
    operationId: apiOperationId
    method: POST
    path: /api/action
```

## Key Concepts

### Topics vs Skills
- **Topics** are conversation flows defined in Copilot Studio — they respond to specific trigger phrases
- **Skills** are external capabilities (APIs, Power Automate flows, etc.) that topics can call
- This project adds a topic that triggers the Canvas App YAML generation skill

### Dataverse Integration
The skill stores generated Canvas App definitions in Dataverse:
- Table: `cr_appdefinition` (see `../code-apps/dataverse/schema.json`)
- The skill writes the generated YAML to this table after generation

### Authentication
Copilot Studio skills can use:
- **No authentication** (for public APIs)
- **API Key** (static key in header/query)
- **OAuth 2.0** (for Microsoft identity platform)
- **Azure Active Directory** (for Entra ID protected resources)

For this project, use **Azure Active Directory (Entra ID)** authentication for the Dataverse connection.

## Importing a Skill into Copilot Studio

1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)
2. Select your Agent → **Topics** → **+ Add** → **Topic from external skill**
3. Upload `copilot-studio/skills/canvas-ui-generator/manifest.yaml`
4. Configure authentication settings
5. Test the skill in the Copilot Studio test panel

## Trigger Phrases for the Canvas App Generator Topic

When building the topic in Copilot Studio, add these example trigger phrases:
- "Generate a Canvas App for me"
- "Create a Power Apps screen"
- "Build a Canvas App from my description"
- "Generate YAML for Power Apps"
- "I need a Canvas App"

## Testing the Skill

After importing the skill into Copilot Studio:
1. Open the test panel in Copilot Studio (chat icon in the top right)
2. Type one of the trigger phrases above
3. The agent should ask for your description and generate the YAML
4. Verify the YAML is saved to the `cr_appdefinition` Dataverse table

## Connecting to Canvas App (Build B)

Once the Copilot Studio Agent is set up, note down the **Agent Endpoint URL** from:
Copilot Studio → your Agent → **Settings** → **Channels** → **Direct Line**

This endpoint URL is used in the Canvas App (`canvas-apps/src/SampleApp.yaml`) to connect to the agent.
