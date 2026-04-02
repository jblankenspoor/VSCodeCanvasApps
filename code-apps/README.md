# Power Apps Code Apps — Build C

This folder contains the scaffolding for **Build C**: a Power Apps Code App built with HTML/JavaScript and Dataverse as the backend.

## What We're Building

A Code App that:
1. Lists, creates, edits, and deletes App Definitions stored in Dataverse
2. Demonstrates the same functionality as the Canvas App (Build B) but using code
3. Allows comparison of development effort, maintainability, and capability

## Folder Structure

```
code-apps/
├── README.md           ← This file
├── src/
│   ├── index.html      ← App entry point and UI
│   └── app.js          ← App logic and Dataverse API calls
└── dataverse/
    └── schema.json     ← Dataverse table definitions (source of truth for all builds)
```

## Prerequisites

- PAC CLI installed and authenticated (see [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md))
- Dataverse environment with tables from `dataverse/schema.json` created
- Power Apps Code Apps feature enabled in your environment

## Step-by-Step Guide

### Step 1: Create the Dataverse Tables

The app uses tables defined in `dataverse/schema.json`. To create them:

**Option A: Using PAC CLI (recommended)**
```bash
# From the code-apps/ directory
pac solution import --path ./dataverse/solution/VSCodeCanvasApps.zip
```
> Note: A solution `.zip` will be added here once generated. For now, use Option B.

**Option B: Manual creation in Power Apps Studio**
1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Select your environment
3. Click **Dataverse** → **Tables** → **+ New table**
4. Create the `App Definition` table with columns as defined in `dataverse/schema.json`

### Step 2: Run the Code App Locally

```bash
# From the code-apps/ directory
pac code-app run --path ./src
```

This opens a local development server. The app connects to your authenticated Dataverse environment.

### Step 3: Deploy to Power Platform

```bash
# From the code-apps/ directory
pac code-app push --path ./src
```

After deployment:
1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Find the app under **Apps**
3. Share it with your users

### Step 4: Connecting to Copilot Studio (Optional)

To add AI capabilities from the Copilot Studio Agent (Build A):
1. Complete Build A and note the agent's Direct Line endpoint
2. In `src/app.js`, uncomment the Copilot Studio integration section
3. Replace `REPLACE_WITH_AGENT_ENDPOINT` with your agent's endpoint URL
4. Redeploy with `pac code-app push --path ./src`

## PAC CLI Quick Reference

```bash
# Authentication
pac auth create --url https://[env].crm[N].dynamics.com
pac auth list
pac auth select --index 1

# Code App commands
pac code-app run --path ./src          # Run locally
pac code-app push --path ./src         # Deploy to Power Platform
pac code-app list                      # List deployed Code Apps

# Environment commands
pac env list                           # List available environments
pac env select --environment [name]    # Switch environment
```

## Comparison with Canvas Apps (Build B)

| Aspect | Build B (Canvas App) | Build C (Code App) |
|--------|---------------------|-------------------|
| UI authoring | YAML + Power Apps Studio | HTML/CSS/JavaScript |
| Data binding | Automatic (formula-based) | Manual (JavaScript API calls) |
| Logic | Power Fx formulas | Full JavaScript |
| Debugging | Power Apps Monitor | Browser DevTools |
| Version control | YAML diffs | Standard code diffs |
| Learning curve | Low (low-code) | Medium (pro-code) |
| Flexibility | Limited by platform | Full web capabilities |
| AI generation | canvas-apps-ui-gen skill | GitHub Copilot inline |

## References

- [Power Apps Code Apps Overview](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)
- [Connect Code Apps to Dataverse](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-dataverse)
- [Connect Code Apps to Copilot Studio](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio)
- [PAC CLI reference](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/code-app)
