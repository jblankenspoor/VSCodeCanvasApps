# Manual Setup Checklist

> Complete every item in this list **before** starting any of the builds in this repository. Items marked **⚠️ Required** will block you from proceeding if skipped.

---

## 1. Microsoft 365 & Power Platform Tenant

- [ ] **⚠️ Required** — You have a Microsoft 365 tenant with Power Platform enabled.
  - If you don't have one: sign up for a [Microsoft 365 Developer Program](https://developer.microsoft.com/en-us/microsoft-365/dev-program) free tenant, or use your organisation's existing tenant.
- [ ] **⚠️ Required** — You have a **Power Apps environment** created (not just the default environment).
  - Go to [Power Platform Admin Center](https://admin.powerplatform.microsoft.com) → **Environments** → **+ New** → create a sandbox environment.
- [ ] **⚠️ Required** — Your user account has the **System Administrator** or **Environment Maker** role in that environment.

---

## 2. Licenses

- [ ] **⚠️ Required** — You have a **Power Apps Premium** license (or a per-app plan) to use Dataverse.
  - Included in Microsoft 365 E5 or available as a standalone add-on.
  - [Compare Power Apps plans](https://powerapps.microsoft.com/en-us/pricing/)
- [ ] **⚠️ Required for Build A** — You have a **Microsoft Copilot Studio** license.
  - Available as a standalone subscription or as part of some Microsoft 365 plans.
  - [Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-studio)
- [ ] **⚠️ Required** — You have a **GitHub Copilot** subscription (Individual, Business, or Enterprise).
  - [GitHub Copilot plans](https://github.com/features/copilot)

---

## 3. Local Development Tools

### VS Code

- [ ] **⚠️ Required** — Install [Visual Studio Code](https://code.visualstudio.com/) (latest stable release).
- [ ] **⚠️ Required** — Install the **GitHub Copilot** VS Code extension:
  - Open VS Code → Extensions (`Ctrl+Shift+X`) → search "GitHub Copilot" → Install.
- [ ] **⚠️ Required** — Install the **GitHub Copilot Chat** VS Code extension (usually bundled with GitHub Copilot).
- [ ] Recommended — Install the **Power Platform Tools** VS Code extension:
  - Extensions → search "Power Platform Tools" → Install.
- [ ] Recommended — Install the **Power Fx** VS Code extension (for formula syntax highlighting):
  - Extensions → search "Power Fx" → Install.

### Node.js

- [ ] **⚠️ Required** — Install [Node.js](https://nodejs.org/) **version 18 or higher** (LTS recommended).
  - Verify in terminal: `node --version` — should show `v18.x.x` or higher.

### PAC CLI (Power Platform CLI)

- [ ] **⚠️ Required** — Install the **PAC CLI** (Power Platform CLI):
  ```bash
  # Option A: via npm (recommended)
  npm install -g pac
  
  # Option B: via .NET global tool
  dotnet tool install --global Microsoft.PowerApps.CLI.Tool
  ```
  - Verify: `pac --version`
- [ ] **⚠️ Required** — Authenticate PAC CLI with your tenant:
  ```bash
  pac auth create --url https://[your-environment].crm[N].dynamics.com
  ```
  - A browser window will open — sign in with your Microsoft 365 account.
  - After login, verify: `pac auth list`

### Git

- [ ] **⚠️ Required** — Install [Git](https://git-scm.com/) and configure your identity:
  ```bash
  git config --global user.name "Your Name"
  git config --global user.email "your@email.com"
  ```

---

## 4. Power Platform Environment Configuration

### Dataverse

- [ ] **⚠️ Required** — Dataverse is enabled in your environment.
  - In [Power Platform Admin Center](https://admin.powerplatform.microsoft.com): select your environment → **Settings** → verify that Dataverse is listed under the environment's features.
- [ ] Create the Dataverse tables defined in [`code-apps/dataverse/schema.json`](./code-apps/dataverse/schema.json):
  - Go to [make.powerapps.com](https://make.powerapps.com) → Select your environment → **Dataverse** → **Tables** → **+ New table** (or import using PAC CLI, see [`code-apps/README.md`](./code-apps/README.md)).

### Copilot Studio (Build A only)

- [ ] Sign in to [Copilot Studio](https://copilotstudio.microsoft.com/) and confirm it is available in your tenant.
- [ ] Create a new **Agent** in Copilot Studio (empty template is fine for now — the skill will be added during Build A).
- [ ] Note down the Agent's **Endpoint URL** — you will need this in the Canvas App (Build B).

---

## 5. GitHub Repository

- [ ] **⚠️ Required** — Fork or clone this repository to your own GitHub account.
  ```bash
  git clone https://github.com/jblankenspoor/VSCodeCanvasApps.git
  cd VSCodeCanvasApps
  ```
- [ ] Open the repository folder in VS Code:
  ```bash
  code .
  ```
- [ ] Verify that GitHub Copilot is active in VS Code (look for the Copilot icon in the status bar at the bottom right).

---

## 6. Optional: Skills CLI (for canvas-apps-ui-gen skill)

If you want to use the `canvas-apps-ui-gen` skill outside of VS Code (e.g., in Claude Code), install the skills CLI:

- [ ] Run in terminal:
  ```bash
  npx skills add ToluVictor/canvas-apps-tools --skill canvas-apps-ui-gen
  ```

---

## Checklist Summary

| Area | Status |
|------|--------|
| Microsoft 365 Tenant | ☐ |
| Power Apps Premium License | ☐ |
| Copilot Studio License | ☐ |
| GitHub Copilot License | ☐ |
| VS Code + Extensions | ☐ |
| Node.js 18+ | ☐ |
| PAC CLI authenticated | ☐ |
| Dataverse environment ready | ☐ |
| Copilot Studio agent created | ☐ |
| Repository cloned | ☐ |

---

> **Next step:** Once all items above are checked off, start with [`docs/01-overview.md`](./docs/01-overview.md) to understand the architecture before building.
