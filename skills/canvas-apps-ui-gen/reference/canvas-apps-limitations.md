# Canvas Apps Limitations Reference

> This file is used by the `canvas-apps-ui-gen` skill to check designs against known Canvas App limitations before generating YAML. Each entry lists an element, its limitation, and how to handle it.

---

## Handle: auto
*These limitations are handled automatically — the skill substitutes the Canvas App alternative without asking.*

| Element | Limitation | Canvas App Alternative |
|---------|-----------|----------------------|
| CSS Grid layout | Not supported | Use nested `GroupContainer` with `LayoutMode.Auto` (horizontal or vertical) |
| CSS Flexbox gap | Not a direct property | Use `LayoutGap` property on `GroupContainer` |
| HTML `<table>` elements | Not supported | Use `Classic/DataTable` or a vertical `Gallery` with header row |
| SVG inline | Not directly supported | Use `Image` control with an SVG URL or base64 data URI |
| Multi-line text (CSS) | Limited | Use `Classic/TextInput` with `Mode: MultiLine` |
| Box shadows | Not natively supported | Use `BorderThickness` + `BorderColor` for visual separation |
| CSS transitions/animations | Not supported | Use `Timer` control for animated state changes |
| `position: fixed` (sticky header) | Not supported | Use a separate control group at top of screen with `Y: 0` |
| Rounded image (border-radius) | Not supported in Image control | Use a circle shape behind the image for avatar effect |
| Tooltips (hover text) | Limited | Use `Tooltip` property on Classic controls |

---

## Handle: ask
*These limitations require a choice from the user. The skill will ask which alternative to use.*

| Element | Limitation | Options |
|---------|-----------|---------|
| Date/time picker with custom styling | Power Apps date picker has fixed styling | (a) Use `Classic/DatePicker` with default styling (b) Use `Classic/TextInput` with manual date parsing |
| File upload | No native file upload control | (a) Use `Classic/AddMediaButton` for images (b) Use `Attachment` column in a Form control (c) Omit this feature |
| Rich text editor | No built-in WYSIWYG editor | (a) Use `Classic/TextInput` with `MultiLine` (b) Use the experimental `RichTextEditor` control (c) Omit formatting, use plain text |
| Charts/graphs (custom) | Limited built-in chart options | (a) Use built-in `Classic/BarChart`/`Classic/PieChart` (b) Use a Power BI tile embed (c) Omit the chart |
| Drag-and-drop reordering | Not natively supported | (a) Use up/down arrow buttons to reorder (b) Omit reordering capability |
| Context menu (right-click) | Not supported | (a) Use a flyout panel with action buttons (b) Use icon buttons inline with each item |
| Multi-select dropdown | Classic dropdown is single-select | (a) Use `ComboBox` control (supports multi-select) (b) Use a `Gallery` with checkboxes |
| Real-time collaboration indicators | Not supported | (a) Use a `Timer` to periodically refresh data (b) Omit collaboration indicators |
| Infinite scroll | Not natively supported | (a) Use `Gallery` with `LoadingSpinner` and `OnScrollPositionChange` (b) Use explicit pagination with Previous/Next buttons |

---

## Handle: skip
*These elements cannot be implemented in Canvas Apps at all and will be excluded from the output.*

| Element | Reason |
|---------|--------|
| WebSockets / real-time push | Power Apps does not support real-time connections (use Power Automate + notifications instead) |
| Local file system access | Browser sandbox prevents direct file access (use SharePoint or Dataverse for storage) |
| Background processes / workers | Canvas Apps cannot run background code (use Power Automate flows) |
| Custom fonts | Only fonts available in Power Apps are supported (cannot load external font files) |
| Browser notifications (Push API) | Not supported in Canvas Apps runtime |
| Multi-window/tab support | Canvas Apps run in a single view — tabs are simulated with gallery/container visibility |
| iFrame embed of arbitrary URLs | Limited; use the `HTML Text` control for controlled HTML content only |
| Server-side rendering | Canvas Apps are client-side only |
