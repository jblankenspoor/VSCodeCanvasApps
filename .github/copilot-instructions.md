# GitHub Copilot — Workspace Instructions

## Project Context

This repository implements three parallel builds of a Power Apps application to compare approaches:

- **Build A (copilot-studio/)**: A Microsoft Copilot Studio Agent with a custom `canvas-apps-ui-gen` skill that generates Power Apps Canvas App YAML. Uses Skills for Copilot Studio pattern.
- **Build B (canvas-apps/)**: A Power Apps Canvas App built from YAML, using GitHub Copilot with the `canvas-apps-ui-gen` agent skill. Based on [ToluVictor/canvas-apps-tools](https://github.com/ToluVictor/canvas-apps-tools).
- **Build C (code-apps/)**: A Power Apps Code App (HTML/JS/TS) with Dataverse as the backend, using the Power Apps Code Apps framework.

All three builds use **Dataverse** as the backend data store where relevant.

## Repository Layout

- `skills/canvas-apps-ui-gen/` — GitHub Copilot Agent Skill for generating Canvas App YAML
- `copilot-studio/` — Copilot Studio skill manifests and documentation
- `canvas-apps/` — Canvas App YAML and project files
- `code-apps/` — Code App source (HTML/JS) and Dataverse schema
- `docs/` — Step-by-step guides for each build
- `.github/instructions/` — Task-specific Copilot instruction files

## Technology Stack

| Area | Technology |
|------|-----------|
| Canvas App UI generation | Power Apps YAML (PA YAML format) |
| Code App | HTML5, vanilla JavaScript or TypeScript |
| Data backend | Microsoft Dataverse |
| AI agent | Microsoft Copilot Studio, GitHub Copilot |
| Skill format | Agent Skills (SKILL.md spec) |
| CI/CD | GitHub Actions |
| CLI tools | PAC CLI (Power Platform CLI), npm |

## Key Conventions

### Canvas App YAML (Power Apps)
- Use Power Apps YAML format (`.yaml` files that can be pasted into Power Apps Studio)
- Control names: PascalCase with a type prefix (e.g., `lblTitle`, `btnSave`, `txtSearch`, `galItems`)
- Always validate YAML against PA2105 / PA2108 / PA1001 rules
- Prefer Modern (Fluent 2) controls for new screens unless the user specifies Classic
- Group containers use AutoLayout where possible for responsive behaviour

### Code Apps (HTML/JS)
- Target the Power Apps Code Apps runtime (not a standalone web app)
- Use the `PowerAppsCodeAppsContext` API for Dataverse access
- Follow the [Power Apps Code Apps documentation](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)

### Dataverse
- Table names: PascalCase prefixed with `cr_` (e.g., `cr_AppDefinition`)
- Column names: lowercase snake_case with prefix (e.g., `cr_app_name`)
- Always define relationships using lookup columns
- Use the schema in `code-apps/dataverse/schema.json` as the source of truth

### Copilot Studio Skills
- Skill manifests use YAML format
- OpenAPI specs must be valid OpenAPI 3.0
- Follow the Skills for Copilot Studio pattern from https://microsoft.github.io/mcscatblog/posts/skills-for-copilot-studio/

## When Helping with This Project

1. **Always check** which build folder you are working in (copilot-studio/, canvas-apps/, or code-apps/) and apply the appropriate instructions file.
2. **Prefer** generating complete, paste-ready artifacts — Canvas App YAML should be copy-pasteable into Power Apps Studio; Code App files should be deployable via PAC CLI.
3. **Reference** the docs/ folder for context on what stage of development you are in.
4. **Update** the relevant `README.md` when adding new files or changing architecture.
5. **Use** the `skills/canvas-apps-ui-gen/SKILL.md` skill when generating Canvas App YAML for Build B.
