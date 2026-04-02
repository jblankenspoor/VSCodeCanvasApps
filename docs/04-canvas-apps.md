# Build B — Canvas Apps via VS Code

> **Goal:** Build a Power Apps Canvas App using VS Code + GitHub Copilot and the `canvas-apps-ui-gen` agent skill. The Canvas App connects to Dataverse and optionally to the Copilot Studio agent from Build A.

---

## Overview

In this build, you will:

1. Use the `canvas-apps-ui-gen` GitHub Copilot skill to generate Canvas App YAML
2. Import the starter scaffold (`canvas-apps/src/SampleApp.yaml`) into Power Apps Studio
3. Connect the app to the Dataverse `cr_appdefinition` table
4. (Optional) Embed the Copilot Studio agent chat panel

**Estimated time:** 1–2 hours (plus time to generate additional screens with Copilot)

**Prerequisites:** All items in [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md) must be complete.

---

## Concepts: Canvas Apps and YAML

### What is a Canvas App?
A Canvas App is a low-code Power Apps application that you build by dragging controls onto a canvas and writing Power Fx formulas. It's the most flexible type of Power Apps app, allowing pixel-perfect layouts.

### What is the YAML format?
Power Apps Studio supports a **YAML text representation** of the app's controls. You can:
- Export a screen as YAML
- Edit YAML in a text editor
- Paste YAML back into Power Apps Studio

This is how the `canvas-apps-ui-gen` skill works — it generates this YAML, which you paste in.

### Power Fx
Power Fx is the formula language used in Canvas Apps (similar to Excel formulas). It's used for:
- Reading data: `=Filter(AppDefinitions, cr_app_name = "MyApp")`
- Writing data: `=Patch(AppDefinitions, Defaults(AppDefinitions), { cr_app_name: "New" })`
- Navigation: `=Navigate(scrDetail, ScreenTransition.Fade)`

---

## Step 1: Open the Repository in VS Code

```bash
# If not already done:
git clone https://github.com/jblankenspoor/VSCodeCanvasApps.git
cd VSCodeCanvasApps
code .
```

VS Code will automatically pick up the Copilot instructions from `.github/copilot-instructions.md` and the canvas apps instruction file from `.github/instructions/canvas-apps.instructions.md`.

---

## Step 2: Review the Starter YAML

Open `canvas-apps/src/SampleApp.yaml` in VS Code.

This file contains two pre-built screens:
- **scrList** — a list screen showing all app definitions from Dataverse, with search and a "New" button
- **scrDetail** — a detail/edit screen with form fields and Save/Cancel/Delete buttons

Read through the YAML to understand:
- How screens are structured (`Screens:` → `Children:`)
- How controls reference their parent (`Parent.Width`)
- How formulas use the `=` prefix
- How navigation works (`Navigate(scrDetail, ScreenTransition.Fade)`)

---

## Step 3: Generate Additional Screens with GitHub Copilot

Use the `canvas-apps-ui-gen` skill to generate more screens:

### Method A — Reference the skill file in chat

1. Open Copilot Chat (`Ctrl+Shift+I`)
2. Click the **Attach** button (paperclip) or drag `skills/canvas-apps-ui-gen/SKILL.md` into the chat
3. Type your request:
   ```
   Using the canvas-apps-ui-gen skill, generate a new screen for a dashboard 
   showing statistics about app definitions. Include: total count, a pie chart 
   of control styles (Modern vs Classic), and a list of the 5 most recently 
   modified apps. Use a light theme with blue accents.
   ```
4. Copilot will ask clarifying questions (Phase 3 of the skill) — answer them
5. Receive the YAML and save it to `canvas-apps/src/DashboardScreen.yaml`

### Method B — Describe in natural language

1. Open Copilot Chat (`Ctrl+Shift+I`)
2. Type:
   ```
   I'm working on a Power Apps Canvas App. Generate YAML for a screen that 
   shows a gallery of app definitions with thumbnail previews. Each item 
   should show the app name, description (truncated to 60 chars), and a 
   colored badge showing the control style (blue for Modern, gray for Classic).
   Use Modern controls and a light theme.
   ```
3. Save the output to `canvas-apps/src/GalleryScreen.yaml`

---

## Step 4: Import the App into Power Apps Studio

### Option A — Create a new app from scratch

1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Select your development environment
3. Click **+ Create** → **Blank canvas app**
4. Set:
   - **App name:** `VSCodeCanvasApps`
   - **Format:** Tablet (or Phone)
5. Click **Create**
6. The Power Apps Studio editor opens

### Import YAML into the app

1. In the left panel, find the **tree view** (Screens)
2. Click the **`</>` (Code view)** icon to switch to YAML mode
3. Select all existing YAML (`Ctrl+A`)
4. Open `canvas-apps/src/SampleApp.yaml` in VS Code, select all (`Ctrl+A`), copy (`Ctrl+C`)
5. Paste into the Power Apps Studio code view
6. Click **Apply** (or equivalent button)
7. The screens should appear in the tree view

---

## Step 5: Connect to Dataverse

1. In Power Apps Studio, click the **Data** icon in the left panel (table icon)
2. Click **+ Add data**
3. Search for `App Definitions` (or `cr_appdefinition`)
4. If it doesn't appear, click **+ New connection** → **Microsoft Dataverse** → sign in
5. Select the `App Definitions` table and click **Connect**

The data source is now available in Power Fx formulas as `AppDefinitions`.

> **Note:** If you see formula errors after connecting, click each control in the tree view and check the formula bar. The table is connected correctly if `ClearCollect(colItems, AppDefinitions)` doesn't show an error.

---

## Step 6: Test the App in Preview

1. Press **F5** (or click the play button) to enter preview mode
2. The list screen should appear — initially empty if no records exist
3. Click **+ New** to create a test record:
   - App Name: `Test App`
   - Description: `My first test`
   - YAML: (leave blank for now)
4. Click **Save** — the record should appear in the list

---

## Step 7: (Optional) Embed the Copilot Studio Agent

After completing Build A and getting the agent's Direct Line endpoint:

1. In Power Apps Studio, go to the `scrDetail` screen
2. Add a new container (`grpCopilotPanel`) on the right side
3. Add a **Copilot (preview)** control inside it (if available in your environment):
   - In the **Insert** panel, search for "Copilot"
   - Set the `AgentEndpoint` property to your Direct Line URL
4. Alternatively, use a **Web browser** control pointing to the agent's web channel URL

---

## Step 8: Save and Publish

1. Click **File** → **Save** (or `Ctrl+S`)
2. Click **File** → **Publish** to make the app available to others
3. Share the app: **File** → **Share** → add users or groups

---

## Working with YAML Files

### Keeping YAML in sync

After making changes in Power Apps Studio:
1. In Code view, select all and copy
2. Paste back into `canvas-apps/src/SampleApp.yaml` in VS Code
3. Commit the change:
   ```bash
   git add canvas-apps/src/SampleApp.yaml
   git commit -m "Update Canvas App YAML with changes from Power Apps Studio"
   git push
   ```

This keeps your YAML in version control.

### Naming convention for new screen files

Save each screen as a separate file:
- `canvas-apps/src/ListScreen.yaml`
- `canvas-apps/src/DetailScreen.yaml`
- `canvas-apps/src/DashboardScreen.yaml`

---

## Common Issues

| Problem | Solution |
|---------|---------|
| "Non-finite number" error after pasting YAML | Save the app and reload Power Apps Studio. This clears automatically. |
| Formula bar shows red underlines | Check that the `AppDefinitions` data source is connected (Step 5). |
| Controls not showing after paste | Try clicking **Apply** again in Code view. If still missing, paste one screen at a time. |
| YAML shows "version" warning | Note the warning in Copilot Chat — the skill will self-heal the version number. |
| App doesn't save | Check you have the Environment Maker role in the environment. |

---

## Tips for Using GitHub Copilot with Canvas Apps

1. **Be specific about layout:** Instead of "make a form", say "make a form with 3 columns: left (labels), middle (inputs), right (validation messages)"
2. **Reference existing controls:** "Add a Delete button similar to btnSave but with a red fill colour"
3. **Ask for Power Fx formulas:** "Write a Power Fx formula to filter the gallery by the selected control style"
4. **Use the instruction file:** The `.github/instructions/canvas-apps.instructions.md` file gives Copilot context automatically when working in the `canvas-apps/` folder

---

## References

- [Power Apps YAML code editor](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/edit-app-text-editor)
- [canvas-apps-tools by ToluVictor](https://github.com/ToluVictor/canvas-apps-tools)
- [Power Fx formula reference](https://learn.microsoft.com/en-us/power-platform/power-fx/formula-reference-overview)
- [Canvas Apps Dataverse connector](https://learn.microsoft.com/en-us/connectors/commondataserviceforapps/)
- [Modern controls in Canvas Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/modern-controls/overview-modern-controls)
