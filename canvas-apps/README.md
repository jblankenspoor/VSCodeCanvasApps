# Canvas Apps — Build B

This folder contains the scaffolding for **Build B**: a Power Apps Canvas App built using VS Code + GitHub Copilot with the `canvas-apps-ui-gen` agent skill.

## What We're Building

A Canvas App that:
1. Connects to the Copilot Studio Agent (from Build A) as its AI assistant
2. Allows users to view, create, and edit app definitions stored in Dataverse
3. Demonstrates the AI-generated YAML workflow end-to-end

## Folder Structure

```
canvas-apps/
├── README.md          ← This file
└── src/
    └── SampleApp.yaml ← Starter Canvas App YAML scaffold
```

## Step-by-Step Guide

### Step 1: Install the canvas-apps-ui-gen Skill

The `canvas-apps-ui-gen` GitHub Copilot agent skill is already in this repository at `skills/canvas-apps-ui-gen/SKILL.md`.

To use it in VS Code GitHub Copilot:
1. Open VS Code in this repository folder
2. Open Copilot Chat (`Ctrl+Shift+I`)
3. In the chat, reference the skill: drag `skills/canvas-apps-ui-gen/SKILL.md` into the chat, or type `#skills/canvas-apps-ui-gen/SKILL.md`
4. Ask Copilot to generate YAML for a screen

### Step 2: Review the Starter App

Open `src/SampleApp.yaml` — this is a starter scaffold with:
- A list screen showing app definitions from Dataverse
- A detail screen for viewing/editing an app definition
- A placeholder for the Copilot Studio Agent chat panel

Review it to understand the structure before generating new screens.

### Step 3: Generate Additional Screens with GitHub Copilot

Use the `canvas-apps-ui-gen` skill to generate additional screens:

1. Open Copilot Chat
2. Describe the screen you want:
   > "Generate a Power Apps screen for creating a new app definition. The screen should have a text input for the app name, a multi-line text input for the description, a rich text area for the YAML, and Save/Cancel buttons at the bottom."
3. Review the generated YAML
4. Save it to `canvas-apps/src/[ScreenName].yaml`

### Step 4: Connect to Dataverse

The app uses the `cr_appdefinition` Dataverse table. Before importing into Power Apps Studio:
1. Ensure the Dataverse table exists (see [`code-apps/dataverse/schema.json`](../code-apps/dataverse/schema.json) and [`code-apps/README.md`](../code-apps/README.md))
2. In Power Apps Studio, add the `App Definitions` Dataverse connection in **Data sources**

### Step 5: Connect to Copilot Studio Agent

To add the Copilot Studio Agent chat panel:
1. Complete Build A first to get the agent's Direct Line endpoint
2. In Power Apps Studio, in the `grpCopilotPanel` container, add the **Copilot** control (Modern/CopilotStudio control or an embedded web view)
3. Set the endpoint to your agent's Direct Line URL

### Step 6: Import into Power Apps Studio

1. Open [make.powerapps.com](https://make.powerapps.com)
2. Select your environment
3. Click **+ Create** → **Canvas app from blank**
4. In the editor, click the **`</>` (Code view)** button in the left panel to open YAML view
5. Select all existing YAML and replace with the content from `src/SampleApp.yaml`
6. Click **Apply** to import
7. Add the Dataverse data source: **Data** → **+ Add data** → search "App Definitions" (cr_appdefinition)
8. Save and publish the app

## Adding New Screens

To add a new screen using GitHub Copilot:

```
1. Open Copilot Chat (Ctrl+Shift+I)
2. Type: "Using the canvas-apps-ui-gen skill, generate a new screen for [your purpose]"
3. Copilot will ask clarifying questions (Phase 3 of the skill)
4. Provide answers and receive the YAML
5. Save the YAML to canvas-apps/src/[ScreenName].yaml
6. Import it into Power Apps Studio using Paste code
```

## References

- [canvas-apps-tools by ToluVictor](https://github.com/ToluVictor/canvas-apps-tools)
- [Power Apps YAML syntax](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/edit-app-text-editor)
- [Power Apps Gallery control](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-gallery)
- [Power Apps Dataverse connector](https://learn.microsoft.com/en-us/connectors/commondataserviceforapps/)
