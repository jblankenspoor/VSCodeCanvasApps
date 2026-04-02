# Build Comparison — Canvas Apps vs Code Apps vs Copilot Studio Skills

> A side-by-side comparison of all three builds to help you decide which approach best fits your team and use case.

---

## Summary

| | Build A (Copilot Studio) | Build B (Canvas App) | Build C (Code App) |
|--|--------------------------|---------------------|-------------------|
| **Target user** | Business users, non-developers | Power Platform makers | Professional developers |
| **UI authoring** | Conversational (no UI code) | Low-code YAML / drag-and-drop | HTML/CSS/JavaScript |
| **AI tooling** | Built into Copilot Studio | GitHub Copilot + canvas-apps-ui-gen skill | GitHub Copilot inline |
| **Data access** | Dataverse via Topics | Power Fx formulas | `PowerAppsCodeAppsContext` API |
| **Debugging** | Copilot Studio test panel | Power Apps Monitor | Browser DevTools |
| **Version control** | Manual export/import | YAML in Git | Standard code in Git |
| **Deployment** | Publish in Copilot Studio | Publish in Power Apps Studio | `pac code-app push` |
| **Learning curve** | Low (no code) | Medium (Power Fx) | Medium-High (JavaScript) |
| **Full web capability** | No | No | Yes |
| **Teams integration** | Native (Copilot Studio) | Via Teams app | Via Teams app |

---

## Detailed Comparison

### 1. Development Speed

**Build A (Copilot Studio)**
- ✅ Fastest for building conversational interfaces
- ✅ No code required for basic flows
- ⚠️ Complex logic requires Power Automate flows (additional tool)
- ⚠️ Skill integration adds setup time

**Build B (Canvas App)**
- ✅ Fast for standard CRUD UI patterns
- ✅ `canvas-apps-ui-gen` skill generates screens in minutes
- ✅ Power Fx formulas are concise and powerful for data operations
- ⚠️ Complex conditional logic can become hard to read in Power Fx
- ⚠️ Limited control over HTML structure and CSS

**Build C (Code App)**
- ✅ Maximum control — implement exactly what you need
- ✅ Familiar HTML/JS/TS patterns for web developers
- ✅ GitHub Copilot inline suggestions are highly effective for JavaScript
- ⚠️ More code to write for basic UI (no drag-and-drop)
- ⚠️ Dataverse API calls are more verbose than Power Fx formulas

---

### 2. Maintenance

**Build A (Copilot Studio)**
- ✅ Topics can be updated without deployment
- ✅ Test panel makes iteration fast
- ⚠️ Hard to version control (exports as solution ZIP)
- ⚠️ Topic logic is visual/declarative — not easy to code review

**Build B (Canvas App)**
- ✅ YAML can be version controlled in Git
- ✅ Power Apps Studio shows changes visually
- ⚠️ YAML can become large for complex apps
- ⚠️ Merging YAML changes from multiple developers is difficult

**Build C (Code App)**
- ✅ Standard Git workflows (branches, PRs, diffs)
- ✅ Code review is straightforward
- ✅ Unit tests are possible
- ⚠️ HTML/CSS/JS changes require redeployment (`pac code-app push`)

---

### 3. AI Tooling Effectiveness

**Build A (Copilot Studio)**
- The agent **is** the AI tool — it generates YAML for the user
- Copilot Studio itself uses AI to suggest topic improvements
- Limited GitHub Copilot usage during development (visual tool)

**Build B (Canvas App)**
- ✅ `canvas-apps-ui-gen` skill is purpose-built for Canvas App YAML generation
- ✅ GitHub Copilot can generate Power Fx formulas effectively
- ✅ Copilot Chat with the skill produces accurate, paste-ready YAML
- ⚠️ GitHub Copilot sometimes hallucinates Power Apps control types — always verify

**Build C (Code App)**
- ✅ GitHub Copilot inline is highly effective for HTML/JavaScript
- ✅ Copilot understands the `PowerAppsCodeAppsContext` API after seeing `app.js`
- ✅ The `code-apps.instructions.md` file helps Copilot stay in context
- ✅ Code is easier to validate automatically (no platform-specific syntax)

---

### 4. Integration with Power Platform Ecosystem

**Build A (Copilot Studio)**
- ✅ Native integration with Microsoft 365 (Teams, SharePoint, Outlook)
- ✅ Can call any Power Automate flow
- ✅ Built-in authentication with Entra ID
- ✅ Dataverse plugin support via topics

**Build B (Canvas App)**
- ✅ 800+ connectors available out of the box
- ✅ Direct Dataverse connection without API code
- ✅ Power Automate integration via `Power Automate` connector
- ✅ SharePoint, Excel, SQL, and hundreds of other sources

**Build C (Code App)**
- ✅ Same Dataverse access as Canvas Apps via `PowerAppsCodeAppsContext`
- ✅ Can call external APIs directly with `fetch()`
- ⚠️ Does not have access to all 800+ connectors (only Dataverse and some platform services)
- ⚠️ Each external API requires custom `fetch()` code

---

### 5. When to Choose Each Approach

**Choose Build A (Copilot Studio)** when:
- Your primary interface is a chatbot (Teams, web chat, phone)
- Your users are non-technical and prefer natural language
- You need to reuse the agent across multiple channels
- You're building something that primarily routes users to information or actions

**Choose Build B (Canvas App)** when:
- You need a visual CRUD app quickly
- Your team has Power Platform experience (Power Fx)
- You need access to many data sources without writing API code
- Your users are internal and familiar with Power Apps-style interfaces

**Choose Build C (Code App)** when:
- Your team has JavaScript/TypeScript developers
- You need custom UI that Canvas Apps can't achieve (complex animations, custom controls)
- You want standard code review and unit testing workflows
- You need to integrate with APIs that don't have Power Platform connectors

---

## Metrics from This Project

After completing all three builds, fill in this table with your own observations:

| Metric | Build A | Build B | Build C |
|--------|---------|---------|---------|
| Time to first working version | | | |
| Lines of code / config written | | | |
| Bugs encountered during development | | | |
| Time to fix a bug | | | |
| Ease of Copilot AI assistance (1–5) | | | |
| Confidence in long-term maintainability (1–5) | | | |

---

## Conclusion

All three builds successfully implement the same functionality. The "best" approach depends entirely on your team's skills and your organisation's existing Power Platform investment:

- **Copilot Studio** is the fastest path to an AI-powered chatbot for non-developers
- **Canvas Apps** strikes the best balance between speed and control for Power Platform teams
- **Code Apps** gives pro-developers maximum flexibility while keeping the Power Platform benefits

For most organisations, a **hybrid approach** is recommended: use Copilot Studio for the conversational AI layer (Build A), Canvas Apps for the operational UI (Build B), and Code Apps when you need custom capabilities the low-code tools can't provide (Build C).
