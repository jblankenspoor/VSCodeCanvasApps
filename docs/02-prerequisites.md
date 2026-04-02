# Prerequisites & Environment Setup

> This guide walks you through setting up everything you need to work with this repository. It is written for people who are **new to Power Platform and VS Code**.

---

## What You Need

Before you can build anything in this repository, you need:

1. A **Microsoft 365 / Power Platform tenant** with the right licences
2. A configured **Power Platform environment** with Dataverse
3. **VS Code** with the right extensions
4. **PAC CLI** (Power Platform CLI) for deploying Code Apps
5. **Node.js** for running tools
6. A **GitHub Copilot** subscription
7. This repository cloned locally

The [`SETUP_CHECKLIST.md`](../SETUP_CHECKLIST.md) lists everything as a checkbox list. This document explains each item in more detail.

---

## 1. Microsoft 365 Tenant

### What is it?
A Microsoft 365 tenant is your organisation's instance of Microsoft cloud services. It provides the identity (user accounts) and licensing for Power Platform, Copilot Studio, and GitHub Copilot.

### Getting one
- **Option A (recommended for learning):** Sign up for the **Microsoft 365 Developer Program** at https://developer.microsoft.com/en-us/microsoft-365/dev-program
  - Free 90-day E5 tenant (renewable)
  - Includes Power Apps Premium and many other licences
  - Takes about 10 minutes to set up
- **Option B:** Use your organisation's existing tenant (you may need to ask your IT admin for access and licences)

---

## 2. Power Platform Environment

### What is it?
An **environment** is an isolated container in Power Platform where apps, flows, and data live. You need a dedicated environment (not the default one) for development.

### Why not the default environment?
The default environment is shared across your entire organisation. Creating a new environment for development:
- Prevents accidental data exposure
- Allows you to experiment without affecting production
- Gives you admin control

### How to create one
1. Go to [Power Platform Admin Center](https://admin.powerplatform.microsoft.com)
2. Click **Environments** in the left panel
3. Click **+ New**
4. Fill in:
   - **Name:** e.g., `VSCodeCanvasApps Dev`
   - **Type:** `Sandbox`
   - **Region:** Select your nearest region
   - **Create a database (Dataverse):** ✅ Yes
5. Click **Save** and wait for provisioning (1–5 minutes)

---

## 3. Required Licences

### Power Apps Premium
Required to connect Canvas Apps and Code Apps to Dataverse.

**How to check:** In Power Platform Admin Center → your environment → **Settings** → **Product** → **Licences** — look for `Power Apps Premium` or `Power Apps per app`.

**How to assign (if you're an admin):** Microsoft 365 Admin Center → **Billing** → **Licences** → assign `Power Apps Premium` to your user.

### Microsoft Copilot Studio
Required for Build A.

**How to check:** Go to [Copilot Studio](https://copilotstudio.microsoft.com/) — if you can sign in and create agents, you have a licence.

**If you don't have one:** Purchase a standalone Copilot Studio licence, or use the free trial at https://www.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-studio.

### GitHub Copilot
Required for all builds (AI code generation in VS Code).

**How to get one:** https://github.com/features/copilot — Individual plan available with a free trial.

---

## 4. Visual Studio Code Setup

### Install VS Code
Download from https://code.visualstudio.com/ — choose the installer for your operating system.

### Required Extensions

Install these by opening VS Code → Extensions panel (`Ctrl+Shift+X`):

| Extension | Search for | Why |
|-----------|-----------|-----|
| GitHub Copilot | "GitHub Copilot" | AI code generation |
| GitHub Copilot Chat | "GitHub Copilot Chat" | Chat interface for Copilot |
| Power Platform Tools | "Power Platform Tools" | PAC CLI integration, formula syntax |

### Verify GitHub Copilot is Active
After installing:
1. Open VS Code
2. Look for the Copilot icon in the **status bar** (bottom right) — it should be visible
3. If prompted, sign in with your GitHub account
4. Open Copilot Chat (`Ctrl+Shift+I`) — you should see the chat panel

### Sign in to Power Platform Tools
After installing Power Platform Tools:
1. Open the **Command Palette** (`Ctrl+Shift+P`)
2. Type `Power Platform: Auth: Create or Update Profile`
3. Select your environment URL and sign in

---

## 5. Node.js

Node.js is required by the PAC CLI (when installed via npm) and by some Canvas Apps tooling.

### Install
Go to https://nodejs.org/ and download the **LTS** version (18.x or higher).

### Verify
Open a terminal and run:
```bash
node --version   # Should show v18.x.x or higher
npm --version    # Should show 9.x.x or higher
```

---

## 6. PAC CLI (Power Platform CLI)

The PAC CLI is the command-line tool for Power Platform. You use it to:
- Authenticate with your environment
- Deploy Code Apps
- Import/export Dataverse solutions

### Install
```bash
npm install -g pac
```

### Verify
```bash
pac --version   # Should show the version number
```

### Authenticate
Connect PAC CLI to your Power Platform environment:
```bash
pac auth create --url https://[your-environment-name].crm[N].dynamics.com
```
- Replace `[your-environment-name]` with your environment's unique name
- Replace `[N]` with the number (e.g., `crm`, `crm4`, `crm6`) — check in Power Platform Admin Center → your environment → **Settings** → the URL

A browser window will open. Sign in with your Microsoft 365 account.

After signing in:
```bash
pac auth list   # Should show your profile as [ACTIVE]
```

---

## 7. Clone the Repository

```bash
# Clone the repository
git clone https://github.com/jblankenspoor/VSCodeCanvasApps.git

# Open in VS Code
cd VSCodeCanvasApps
code .
```

VS Code will detect the `.github/copilot-instructions.md` file automatically and use it to provide project-specific context to GitHub Copilot.

---

## 8. Verify Everything Works

Run through this quick verification checklist:

```bash
# Node.js
node --version        # v18.x.x or higher ✓

# npm
npm --version         # 9.x.x or higher ✓

# PAC CLI
pac --version         # Version number shown ✓
pac auth list         # [ACTIVE] profile listed ✓
```

In VS Code:
- Open Copilot Chat (`Ctrl+Shift+I`) → type "Hello" → Copilot responds ✓
- Open `skills/canvas-apps-ui-gen/SKILL.md` → syntax highlighted ✓

---

## Troubleshooting

| Problem | Solution |
|---------|---------|
| `pac: command not found` | Ensure Node.js is installed and `npm bin -g` is in your `PATH`. Try restarting your terminal. |
| PAC auth fails | Ensure your Microsoft 365 account has the correct roles in the environment (System Administrator or Environment Maker). |
| GitHub Copilot not responding | Sign out and back in: VS Code → Accounts (bottom left) → sign out of GitHub → sign back in. |
| Power Platform Tools not connecting | Open Command Palette → `Power Platform: Auth: Create or Update Profile` → re-authenticate. |
| Node.js 16 installed (too old) | Uninstall and reinstall Node.js 18 LTS from https://nodejs.org/. |

---

## Next Steps

Once your environment is set up:
- **Build A:** [`docs/03-skills-copilot-studio.md`](./03-skills-copilot-studio.md)
- **Build B:** [`docs/04-canvas-apps.md`](./04-canvas-apps.md)
- **Build C:** [`docs/05-code-apps-dataverse.md`](./05-code-apps-dataverse.md)
