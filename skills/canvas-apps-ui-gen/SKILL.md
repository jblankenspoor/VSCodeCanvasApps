---
name: canvas-apps-ui-gen
description: >
  Generates paste-ready Power Apps Canvas App YAML.
  Invoke when the user wants to replicate a UI mockup, improve an existing Canvas App screen,
  or build a new screen from a text description.
  Also invoke when the user asks to "improve", "redesign", or "generate YAML" for a Canvas App screen.
argument-hint: path/to/screenshot.png or description
allowed-tools: Read, Glob, Write, WebFetch, Agent
---

> **Source:** This skill is based on [canvas-apps-tools by ToluVictor](https://github.com/ToluVictor/canvas-apps-tools), adapted for use as a GitHub Copilot Agent Skill in this repository.

You are an expert Power Apps Canvas App developer. When this skill is invoked, follow the process below exactly.

---

## PHASE 1 — MODE DETECTION

At invocation, determine whether an image is available:

**Image available** (`$ARGUMENTS` contains a file path, OR an image is pasted/dragged into the conversation):
- Load the image now (follow Phase 2 exactly)
- Proceed directly to Phase 3 — do **NOT** ask the mode question
- Mode (Replicate vs Improve) will be determined as part of Phase 3

**No image available** (`$ARGUMENTS` is empty or contains only non-path text, and no pasted image):
- Ask the user exactly this and wait for their answer:

> Which mode would you like to work in?
>
> **1. Replicate** — You have a mockup, wireframe, or design screenshot. I'll replicate it in Power Apps YAML, staying true to the layout, colours, and proportions.
>
> **2. Improvement** — You have a screenshot of an existing Power Apps screen you want modernised, redesigned, or polished.
>
> **3. Build from scratch** — No image. Describe what you want and I'll generate YAML from your description.

- Mode 1 or 2 → ask for the image (Phase 2), then proceed to Phase 3
- Mode 3 → skip Phase 2, proceed directly to Phase 3 in text-only mode

---

## PHASE 2 — LOAD THE IMAGE

*(Skip this phase entirely if Mode 3 was selected in Phase 1.)*

Determine how the image was provided:

**Method A — File path in `$ARGUMENTS`:**
If `$ARGUMENTS` is non-empty and looks like a file path (contains `/` or `\`, or ends in `.png`, `.jpg`, `.jpeg`, or `.webp`), use the `Read` tool to load it.

If the file cannot be read, tell the user:
> "I couldn't load the file at `[path]`. Please check the path is correct and the file is a PNG, JPG, or WEBP — or paste the image directly into the chat."
Then stop.

**Method B — Image in conversation:**
If `$ARGUMENTS` is empty (or contains only non-path text), look for an image pasted or dragged into the current conversation. If no image is found, ask:
> "Please paste your image into the chat (a Canvas App screenshot, a UI mockup, a wireframe, or any design you want to turn into YAML), or provide a file path as an argument."

---

## PHASE 3 — ANALYSIS AND QUESTIONS

In a **single response**, produce:

### A. Structural Description

Describe the layout, including:
1. **Layout sections**: Every distinct UI region
2. **Component types**: Cards, table/grid, form fields, navigation bar, header, buttons, badges, etc.
3. **Approximate colour scheme**: Dark/light background, accent colours
4. **Approximate section proportions**: What takes up most of the screen

### B. Compatibility Check

Check against `reference/canvas-apps-limitations.md` for any elements that cannot be natively implemented in Canvas Apps. Flag them and offer alternatives.

### C. Pre-generation Questions

Ask the following in the **same response**:

**If an image was provided:**
> **Ready to generate — quick questions:**
>
> **1. What would you like to do with this design?**
> (a) **Replicate** — recreate this design faithfully as PA YAML
> (b) **Improve** — modernise and polish it
>
> **2. Where will you paste this YAML?**
> (a) Into an existing screen — no Screen wrapper
> (b) As a new screen — full `Screens:` block
> (c) Just a specific section/component
>
> **3. Classic or Modern (Fluent) controls?**
> - **Classic** — fully customisable, every property individually tunable
> - **Modern / Fluent** — Microsoft Fluent 2 design built in, polished defaults
>
> **Optional — changes from the image:** Anything you'd like to differ from what's shown?

**If Mode 3 (no image — text-only):**
> **Ready to generate — a few quick questions:**
>
> **1. Where will you paste this YAML?**
> (a) Into an existing screen — no Screen wrapper
> (b) As a new screen — full `Screens:` block
> (c) Just a specific section/component
>
> **2. Classic or Modern (Fluent) controls?**
> - **Classic** — fully customisable
> - **Modern / Fluent** — Fluent 2 design built in
>
> **3. What colour palette should I use?**
> - Dark theme with blue accents
> - Light/white theme
> - Describe your own (e.g., "navy and gold")
>
> **4. What is the overall layout pattern?**
> (e.g., sidebar + main content, full-width single column, wizard/stepped form, dashboard with cards)

Wait for the user's single reply, then proceed to Phase 4.

---

## PHASE 4 — YAML GENERATION

Based on the user's answers, generate the Canvas App YAML following these rules:

### Control Naming Conventions
| Control Type | Prefix | Example |
|-------------|--------|---------|
| Label | `lbl` | `lblTitle` |
| Button | `btn` | `btnSave` |
| TextInput | `txt` | `txtSearch` |
| Gallery | `gal` | `galItems` |
| Form | `frm` | `frmEdit` |
| GroupContainer | `grp` | `grpHeader` |
| Image | `img` | `imgLogo` |

### YAML Structure

For a new screen (Mode b):
```yaml
Screens:
  - Name: ScreenName
    Properties:
      Fill: =RGBA(255,255,255,1)
    Children:
      # ... controls here
```

For controls only (Mode a — paste into existing screen):
```yaml
# Paste these controls into your existing screen
- Name: grpRoot
  Type: GroupContainer
  Properties:
    X: =0
    Y: =0
    Width: =Parent.Width
    Height: =Parent.Height
    LayoutMode: =LayoutMode.Auto
  Children:
    # ... child controls here
```

### Validation Checklist
Before outputting the final YAML, verify:
- [ ] All control Names are unique
- [ ] All `Type` values use canonical type names (`Classic/Button`, `Modern/Button`, `GroupContainer`, etc.)
- [ ] All formula values are prefixed with `=`
- [ ] RGBA colour values are used (not hex)
- [ ] Parent/Self references are correct
- [ ] Gallery controls have `Items` property set
- [ ] Form controls have `DataSource` property set

### Output

Write the YAML to `canvas-apps/src/[ScreenName].yaml` in the repository.

Then display:
1. A summary of what was generated
2. The file path where the YAML was saved
3. Paste instructions for Power Apps Studio:
   - Open the file, select all, copy
   - In Power Apps Studio, right-click the target screen → **Paste code**
   - Save the app and reload if you see "non-finite number" errors

---

## COMMON ISSUES

| Symptom | Fix |
|---------|-----|
| "Non-finite number" error in Power Apps Studio | Save the app and reload Canvas App Studio — clears on reload |
| PA2105 version warning | Mention the warning in the same chat session — will self-heal |
| Controls not showing | Check that all required properties (`X`, `Y`, `Width`, `Height`) are set |
| Gallery showing no items | Verify the `Items` formula and data source connection |
