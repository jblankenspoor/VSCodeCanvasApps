# Build C — Power Apps Code Apps with Dataverse

> **Goal:** Build the same App Definition Manager as Build B, but using Power Apps Code Apps (HTML/JavaScript) with Dataverse as the backend. Compare with the Canvas App approach.

---

## Overview

In this build, you will:

1. Ensure the Dataverse table exists (`cr_appdefinition`)
2. Run the Code App locally using PAC CLI
3. Deploy it to Power Platform
4. (Optional) Connect it to the Copilot Studio agent from Build A

**Estimated time:** 1–2 hours

**Prerequisites:** All items in [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md) must be complete.

---

## Concepts: What is a Code App?

### Power Apps Code Apps vs Canvas Apps

| | Canvas App | Code App |
|--|-----------|---------|
| **UI authoring** | Drag-and-drop + YAML | HTML/CSS/JavaScript |
| **Data binding** | Automatic (Power Fx) | Manual (JavaScript API) |
| **Logic** | Power Fx formulas | Full JavaScript/TypeScript |
| **Debugging** | Power Apps Monitor | Browser DevTools |
| **Version control** | YAML diffs | Standard code diffs |
| **Flexibility** | Limited by platform | Full web capabilities |
| **Runtime** | Power Apps runtime | Power Apps runtime |
| **Dataverse access** | Built-in connectors | `PowerAppsCodeAppsContext` API |

Code Apps are part of the Power Apps **pro-developer extensibility** model. They're ideal for teams with JavaScript developers who want the power of the Power Platform (Dataverse, connectors, ALM) without the constraints of low-code authoring.

Reference: [Power Apps Code Apps Overview](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)

---

## Step 1: Verify the Dataverse Table

Both Build B and Build C use the same Dataverse table. If you completed Build B, skip this step.

**If you haven't created the table:**
1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Select your environment
3. Click **Dataverse** → **Tables** → **+ New table**
4. Create the `App Definition` table as described in `code-apps/dataverse/schema.json`

---

## Step 2: Review the Code App Structure

The Code App is in `code-apps/src/`:

```
code-apps/src/
├── index.html    ← UI: layout, styles, HTML structure
└── app.js        ← Logic: Dataverse API calls, event handlers
```

### `index.html`
The HTML file defines:
- The app's CSS (design tokens matching Build B's colours)
- The list view (header, search bar, app item list)
- The detail panel (form for create/edit)

No JavaScript framework is used — vanilla HTML/CSS for clarity and simplicity.

### `app.js`
The JavaScript file contains:
- `init()` — gets the `PowerAppsCodeAppsContext` and loads data
- `loadRecords()` — queries Dataverse for all `cr_appdefinition` records
- `saveRecord()` — creates or updates a record
- `deleteRecord()` — deletes a record
- `renderList()` — renders the app list from the data
- `filterRecords()` — client-side search filtering
- Event handlers for all UI interactions

---

## Step 3: Run the Code App Locally

### Ensure PAC CLI is authenticated

```bash
pac auth list          # Should show [ACTIVE] profile
```

If no profile is active:
```bash
pac auth create --url https://[your-env].crm[N].dynamics.com
```

### Start the local dev server

```bash
# From the repository root:
pac code-app run --path ./code-apps/src
```

This opens a browser window (or gives you a localhost URL) with the app running, connected to your live Dataverse environment.

> **Note:** Code Apps run in the Power Apps runtime even locally. The `PowerAppsCodeAppsContext` object is injected by the runtime.

### Expected behaviour

On first load:
- The status bar shows "Connecting to Dataverse…" then disappears
- The app list is empty (no records yet)
- Clicking **+ New** opens the detail panel

Create a test record:
1. Click **+ New**
2. Enter an app name (required)
3. Add a description
4. Click **Save**
5. The record appears in the list

---

## Step 4: Understanding the Dataverse API

The `PowerAppsCodeAppsContext` API provides a `webAPI` object for Dataverse operations. Here's how each operation works in the Code App:

### Reading records
```javascript
// Fetch all records, sorted by creation date
const result = await appContext.webAPI.retrieveMultipleRecords(
  "cr_appdefinition",
  "?$select=cr_app_name,cr_description,cr_app_yaml&$orderby=createdon desc"
);
const records = result.entities;  // Array of objects
```

### Creating a record
```javascript
const newRecord = {
  cr_app_name: "My New App",
  cr_description: "A test app",
  cr_app_yaml: "Screens:\n  ..."
};
const created = await appContext.webAPI.createRecord("cr_appdefinition", newRecord);
// created.id = GUID of the new record
```

### Updating a record
```javascript
await appContext.webAPI.updateRecord(
  "cr_appdefinition",
  "00000000-0000-0000-0000-000000000000",   // record GUID
  { cr_app_name: "Updated Name" }
);
```

### Deleting a record
```javascript
await appContext.webAPI.deleteRecord(
  "cr_appdefinition",
  "00000000-0000-0000-0000-000000000000"    // record GUID
);
```

Reference: [Connect Code Apps to Dataverse](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-dataverse)

---

## Step 5: Make Changes Using GitHub Copilot

Try using GitHub Copilot to extend the Code App:

### Example: Add a sort feature

1. Open `code-apps/src/app.js` in VS Code
2. Open Copilot Chat (`Ctrl+Shift+I`)
3. Ask:
   ```
   Add a sort dropdown to the Code App. The dropdown should allow sorting by 
   app name (A-Z, Z-A) and by creation date (newest first, oldest first). 
   Update the filterRecords function to apply the selected sort, and add the 
   HTML for the sort control to index.html.
   ```
4. Review the suggested changes and apply them

### Example: Add input validation

1. Ask Copilot Chat:
   ```
   Add validation to the saveRecord function in app.js. Validate that:
   - App Name is not empty (already done)
   - App Name is at most 200 characters
   - If YAML is provided, it starts with "Screens:" or is blank
   Show inline validation error messages near each field.
   ```

---

## Step 6: Deploy to Power Platform

```bash
# From the repository root:
pac code-app push --path ./code-apps/src
```

This deploys the Code App to your Power Platform environment.

After deployment:
1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Click **Apps** in the left nav
3. Find your Code App (named after the folder or set by PAC CLI)
4. Click to open it

### Set a custom app name

Before deploying, you can create a `pac.json` file in `code-apps/src/` (if PAC CLI supports it), or rename the app after deployment in Power Apps Studio.

---

## Step 7: (Optional) Connect to Copilot Studio Agent

After completing Build A, add the Copilot Studio agent to the Code App:

1. Open `code-apps/src/app.js`
2. Find this line at the top:
   ```javascript
   const COPILOT_ENDPOINT = "REPLACE_WITH_AGENT_ENDPOINT";
   ```
3. Replace `REPLACE_WITH_AGENT_ENDPOINT` with your agent's Direct Line endpoint URL
4. Find the commented-out `generateYamlWithCopilot` function and uncomment it
5. Add a **Generate with AI** button in `index.html` that calls this function
6. Redeploy: `pac code-app push --path ./code-apps/src`

Reference: [Connect Code Apps to Copilot Studio](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio)

---

## Step 8: Compare with Build B

After both builds are working, see [`docs/06-comparison.md`](./06-comparison.md) for a detailed side-by-side comparison of:
- Lines of code / configuration
- Time to implement features
- Debugging experience
- AI tooling effectiveness

---

## Troubleshooting

| Problem | Solution |
|---------|---------|
| `PowerAppsCodeAppsContext is not defined` | The Code App must be run via `pac code-app run`, not by opening `index.html` directly in a browser. The context is injected by the Power Apps runtime. |
| `Error: No auth profile selected` | Run `pac auth select --index 1` (or the relevant index from `pac auth list`). |
| `Table not found` error | Ensure the `cr_appdefinition` table was created in the same environment as your auth profile. |
| App deploys but shows blank | Check browser console for errors. Common cause: missing `PowerAppsCodeAppsContext.create()` call or unhandled promise rejection. |
| CORS errors | These should not occur via `pac code-app run`. If they do, ensure you're using the PAC CLI dev server, not a standalone HTTP server. |

---

## References

- [Power Apps Code Apps Overview](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)
- [Connect Code Apps to Dataverse](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-dataverse)
- [Connect Code Apps to Copilot Studio](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio)
- [PAC CLI code-app commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/code-app)
- [Dataverse WebAPI reference](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
