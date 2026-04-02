---
applyTo: "code-apps/**"
---

# Power Apps Code Apps Development Instructions

## What You Are Working On

You are working on **Build C** of the VSCodeCanvasApps project: a Power Apps Code App built using HTML/JavaScript with Dataverse as the backend, following the [Power Apps Code Apps framework](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview).

## What is a Code App?

A Power Apps Code App is a web application (HTML/CSS/JavaScript or TypeScript) that runs inside the Power Apps runtime. Unlike traditional Canvas Apps:
- You write code directly (no low-code drag-and-drop)
- You have full control over the UI and logic
- You access Dataverse through the `PowerAppsCodeAppsContext` API
- The app is deployed via PAC CLI and hosted by Power Platform

## Project Structure

```
code-apps/
├── src/
│   ├── index.html      ← App entry point
│   └── app.js          ← App logic and Dataverse API calls
└── dataverse/
    └── schema.json     ← Dataverse table definitions (source of truth)
```

## Development Conventions

### HTML
- Use semantic HTML5 elements (`<main>`, `<section>`, `<article>`, `<nav>`, etc.)
- Keep the HTML minimal — logic goes in `app.js`
- Use CSS custom properties for theming (defined in `<style>` block in `index.html`)
- Reference Microsoft Fluent UI for styling patterns where possible

### JavaScript
- Use modern ES2020+ syntax (async/await, optional chaining, nullish coalescing)
- No external framework dependencies unless explicitly needed
- Keep functions small and single-purpose
- Use JSDoc comments for all exported functions

### Accessing Dataverse
Use the `PowerAppsCodeAppsContext` global object:

```javascript
// Get the context object
const context = await PowerAppsCodeAppsContext.create();

// Read records from a Dataverse table
const result = await context.webAPI.retrieveMultipleRecords(
  "cr_appdefinition",           // table logical name (lowercase)
  "?$select=cr_app_name,cr_app_yaml&$orderby=createdon desc"
);
const records = result.entities;

// Create a record
const newRecord = {
  "cr_app_name": "My App",
  "cr_app_yaml": "Screens:\n  ..."
};
const created = await context.webAPI.createRecord("cr_appdefinition", newRecord);

// Update a record
await context.webAPI.updateRecord("cr_appdefinition", recordId, {
  "cr_app_name": "Updated Name"
});

// Delete a record
await context.webAPI.deleteRecord("cr_appdefinition", recordId);
```

### Dataverse Table Naming
- Logical table name: `cr_appdefinition` (lowercase, no spaces)
- Display name: `App Definition`
- Column logical names: `cr_app_name`, `cr_app_yaml`, `cr_description`
- System columns always available: `cr_appdefinitionid` (GUID primary key), `createdon`, `modifiedon`, `createdby`

## PAC CLI Commands

### Deploy the Code App
```bash
# Authenticate (first time only)
pac auth create --url https://[your-env].crm[N].dynamics.com

# Push the Code App to Power Platform
pac code-app push --path ./src --environment [environment-id]

# List deployed Code Apps
pac code-app list

# Run locally for development
pac code-app run --path ./src
```

### Manage Dataverse Tables
```bash
# Export solution (includes tables)
pac solution export --name YourSolutionName --path ./dataverse/solution

# Import solution
pac solution import --path ./dataverse/solution/YourSolutionName.zip
```

## Connecting to Copilot Studio
To connect this Code App to a Copilot Studio Agent:

1. In the Code App (`app.js`), use the Copilot Studio Direct Line channel:
```javascript
const copilotEndpoint = "https://[your-agent-endpoint].api.powerva.microsoft.com/";
// See: https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio
```

2. Follow the steps in [`docs/05-code-apps-dataverse.md`](../../docs/05-code-apps-dataverse.md) for full integration.

## Common PAC CLI Errors

| Error | Fix |
|-------|-----|
| `No auth profile selected` | Run `pac auth select --index [N]` to pick a profile |
| `Environment not found` | Run `pac env list` and use the correct environment URL |
| `Table not found` | Ensure Dataverse tables are imported from `dataverse/schema.json` first |
