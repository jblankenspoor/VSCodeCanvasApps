---
applyTo: "canvas-apps/**"
---

# Canvas Apps Development Instructions

## What You Are Working On

You are working on **Build B** of the VSCodeCanvasApps project: a Power Apps Canvas App built using GitHub Copilot and the `canvas-apps-ui-gen` agent skill.

## Power Apps YAML Rules

### File Structure
Canvas App YAML files must follow this structure:
```yaml
Screens:
  - Name: ScreenName
    Properties:
      Fill: =RGBA(255,255,255,1)
    Children:
      - Name: ControlName
        Type: Classic/Label
        Properties:
          Text: ="Hello World"
```

### Naming Conventions
| Control Type | Prefix | Example |
|-------------|--------|---------|
| Label | `lbl` | `lblTitle` |
| Button | `btn` | `btnSave` |
| TextInput | `txt` | `txtSearch` |
| Gallery | `gal` | `galItems` |
| Form | `frm` | `frmEdit` |
| GroupContainer | `grp` | `grpHeader` |
| Image | `img` | `imgLogo` |
| Icon | `ico` | `icoClose` |
| Timer | `tmr` | `tmrRefresh` |
| DataTable | `dtb` | `dtbOrders` |

### PA YAML Validation Rules
- **PA2105**: `HostType` must be `"Canvas"` at the top of the file
- **PA2108**: All control `Type` values must use the canonical type name
- **PA1001**: `Name` properties must be unique across the entire app

### RGBA Color Format
Always use RGBA format: `RGBA(r, g, b, a)` — never use hex colour codes.

### Control Types Reference
- Modern controls: `Modern/Button`, `Modern/TextInput`, `Modern/Dropdown`, `Modern/DataTable`
- Classic controls: `Classic/Button`, `Classic/TextInput`, `Classic/DropDown`, `Classic/Gallery`, `Classic/DataTable`
- Container types: `GroupContainer` (layout container)
- Screen types: `Screen`

### Formulas
- All property values that are formulas must be prefixed with `=`
- String literals do NOT need `=` prefix
- Use `Self` to reference the current control's own properties
- Use `Parent` to reference the parent container's properties
- Use `ThisItem` inside Galleries

## Dataverse Connection
The Canvas App uses Dataverse tables defined in `../code-apps/dataverse/schema.json`.

To connect to Dataverse in Canvas App formulas:
```powerfx
// Read items
ClearCollect(colItems, AppDefinitions);

// Create a record
Patch(AppDefinitions, Defaults(AppDefinitions), {
  cr_app_name: txtAppName.Text,
  cr_app_yaml: txtYaml.Text
});

// Update a record
Patch(AppDefinitions, galItems.Selected, {
  cr_app_name: txtAppName.Text
});

// Delete a record
Remove(AppDefinitions, galItems.Selected);
```

## Using the canvas-apps-ui-gen Skill
To generate YAML for a new screen:
1. Open Copilot Chat in VS Code (`Ctrl+Shift+I`)
2. Reference the skill: reference `skills/canvas-apps-ui-gen/SKILL.md` in your prompt
3. Describe the screen you want to build
4. Copy the generated YAML to `canvas-apps/src/`

## Pasting YAML into Power Apps Studio
1. Open the generated `.yaml` file
2. Select all (`Ctrl+A`) and copy (`Ctrl+C`)
3. In Power Apps Studio, right-click the target screen in the tree view
4. Select **Paste code**
5. Validate and adjust as needed

## Common Issues
- If Power Apps Studio shows "non-finite number" errors after pasting: save and reload the app — this clears on reload
- If PA2105 version warning appears: note the warning in the same Copilot session and the skill will self-heal
