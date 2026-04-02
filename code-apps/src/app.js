/**
 * Code App: Canvas App Definitions
 * Build C — VSCodeCanvasApps project
 *
 * Connects to Dataverse (cr_appdefinition table) via the PowerAppsCodeAppsContext API.
 * Reference: https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview
 */

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Dataverse logical table name (lowercase, no spaces) */
const TABLE_NAME = "cr_appdefinition";

/** Dataverse column logical names */
const COL = {
  ID: "cr_appdefinitionid",
  NAME: "cr_app_name",
  DESC: "cr_description",
  YAML: "cr_app_yaml",
};

/**
 * Copilot Studio Agent endpoint (Build A).
 * Replace with your agent's Direct Line token endpoint after completing Build A.
 * Reference: https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio
 */
const COPILOT_ENDPOINT = "REPLACE_WITH_AGENT_ENDPOINT";

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

let appContext = null;      // PowerAppsCodeAppsContext instance
let allRecords = [];        // All records fetched from Dataverse
let selectedRecord = null;  // Currently selected record (null = new)

// ---------------------------------------------------------------------------
// DOM references
// ---------------------------------------------------------------------------

const statusBar     = document.getElementById("statusBar");
const appList       = document.getElementById("appList");
const emptyState    = document.getElementById("emptyState");
const txtSearch     = document.getElementById("txtSearch");
const detailPanel   = document.getElementById("detailPanel");
const detailTitle   = document.getElementById("detailTitle");
const detailForm    = document.getElementById("detailForm");
const fldName       = document.getElementById("fldName");
const fldDesc       = document.getElementById("fldDesc");
const fldYaml       = document.getElementById("fldYaml");
const btnNew        = document.getElementById("btnNew");
const btnBack       = document.getElementById("btnBack");
const btnCancelDetail = document.getElementById("btnCancelDetail");
const btnSave       = document.getElementById("btnSave");
const btnDelete     = document.getElementById("btnDelete");

// ---------------------------------------------------------------------------
// Initialisation
// ---------------------------------------------------------------------------

/**
 * Initialise the app.
 * Gets the PowerAppsCodeAppsContext and loads data from Dataverse.
 */
async function init() {
  showStatus("Connecting to Dataverse…", "loading");
  try {
    // Get the Power Apps Code Apps context object
    // In the Code Apps runtime, PowerAppsCodeAppsContext is a global provided by the platform.
    appContext = await PowerAppsCodeAppsContext.create();
    hideStatus();
    await loadRecords();
  } catch (err) {
    showStatus(`Failed to initialise: ${err.message}`, "error");
    console.error("[init] Error:", err);
  }
}

// ---------------------------------------------------------------------------
// Data access — Dataverse
// ---------------------------------------------------------------------------

/**
 * Load all records from the cr_appdefinition Dataverse table.
 * Reference: https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-dataverse
 */
async function loadRecords() {
  showStatus("Loading…", "loading");
  try {
    const query = `?$select=${COL.NAME},${COL.DESC},${COL.YAML}&$orderby=createdon desc`;
    const result = await appContext.webAPI.retrieveMultipleRecords(TABLE_NAME, query);
    allRecords = result.entities;
    hideStatus();
    renderList(allRecords);
  } catch (err) {
    showStatus(`Failed to load records: ${err.message}`, "error");
    console.error("[loadRecords] Error:", err);
  }
}

/**
 * Save the current form values to Dataverse.
 * Creates a new record if selectedRecord is null, otherwise updates.
 */
async function saveRecord() {
  const name = fldName.value.trim();
  if (!name) {
    fldName.focus();
    showStatus("App Name is required.", "error");
    return;
  }

  const payload = {
    [COL.NAME]: name,
    [COL.DESC]: fldDesc.value.trim(),
    [COL.YAML]: fldYaml.value.trim(),
  };

  showStatus("Saving…", "loading");
  btnSave.disabled = true;

  try {
    if (selectedRecord === null) {
      await appContext.webAPI.createRecord(TABLE_NAME, payload);
    } else {
      await appContext.webAPI.updateRecord(TABLE_NAME, selectedRecord[COL.ID], payload);
    }
    hideStatus();
    closeDetail();
    await loadRecords();
  } catch (err) {
    showStatus(`Failed to save: ${err.message}`, "error");
    console.error("[saveRecord] Error:", err);
  } finally {
    btnSave.disabled = false;
  }
}

/**
 * Delete the currently selected record from Dataverse.
 */
async function deleteRecord() {
  if (!selectedRecord) return;
  if (!confirm(`Delete "${selectedRecord[COL.NAME]}"? This cannot be undone.`)) return;

  showStatus("Deleting…", "loading");
  try {
    await appContext.webAPI.deleteRecord(TABLE_NAME, selectedRecord[COL.ID]);
    hideStatus();
    closeDetail();
    await loadRecords();
  } catch (err) {
    showStatus(`Failed to delete: ${err.message}`, "error");
    console.error("[deleteRecord] Error:", err);
  }
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

/**
 * Render the list of app records.
 * @param {object[]} records - Array of Dataverse entity objects
 */
function renderList(records) {
  // Remove all items except the empty state placeholder
  const items = appList.querySelectorAll(".app-item");
  items.forEach(el => el.remove());

  if (records.length === 0) {
    emptyState.textContent = "No app definitions found. Click + New to create one.";
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  records.forEach(record => {
    const li = document.createElement("li");
    li.className = "app-item";
    li.innerHTML = `
      <div class="app-item-info">
        <div class="app-item-name">${escapeHtml(record[COL.NAME] ?? "")}</div>
        <div class="app-item-desc">${escapeHtml(record[COL.DESC] ?? "No description")}</div>
      </div>
      <button class="btn btn-secondary">View →</button>
    `;
    li.querySelector("button").addEventListener("click", () => openDetail(record));
    appList.appendChild(li);
  });
}

// ---------------------------------------------------------------------------
// Detail panel
// ---------------------------------------------------------------------------

/**
 * Open the detail panel for creating a new record.
 */
function openNew() {
  selectedRecord = null;
  detailTitle.textContent = "New App Definition";
  fldName.value = "";
  fldDesc.value = "";
  fldYaml.value = "";
  btnDelete.style.display = "none";
  openDetailPanel();
}

/**
 * Open the detail panel for an existing record.
 * @param {object} record - The Dataverse entity object to display
 */
function openDetail(record) {
  selectedRecord = record;
  detailTitle.textContent = record[COL.NAME] ?? "App Definition";
  fldName.value = record[COL.NAME] ?? "";
  fldDesc.value = record[COL.DESC] ?? "";
  fldYaml.value = record[COL.YAML] ?? "";
  btnDelete.style.display = "inline-flex";
  openDetailPanel();
}

/** Show the detail panel. */
function openDetailPanel() {
  detailPanel.classList.add("open");
  hideStatus();
  fldName.focus();
}

/** Hide the detail panel and return to the list. */
function closeDetail() {
  detailPanel.classList.remove("open");
  selectedRecord = null;
}

// ---------------------------------------------------------------------------
// Search / filter
// ---------------------------------------------------------------------------

/**
 * Filter the displayed records by the search query.
 * @param {string} query - The search string
 */
function filterRecords(query) {
  const q = query.toLowerCase();
  if (!q) {
    renderList(allRecords);
    return;
  }
  const filtered = allRecords.filter(r =>
    (r[COL.NAME] ?? "").toLowerCase().includes(q) ||
    (r[COL.DESC] ?? "").toLowerCase().includes(q)
  );
  renderList(filtered);
}

// ---------------------------------------------------------------------------
// Copilot Studio Integration (optional — uncomment after completing Build A)
// ---------------------------------------------------------------------------

/*
async function generateYamlWithCopilot(description) {
  if (COPILOT_ENDPOINT === "REPLACE_WITH_AGENT_ENDPOINT") {
    alert("Please set COPILOT_ENDPOINT in app.js to your Copilot Studio agent endpoint.");
    return;
  }

  // Reference: https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-copilot-studio
  const response = await fetch(COPILOT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description, controlStyle: "Modern", pasteTarget: "new-screen" })
  });

  if (!response.ok) throw new Error(`Copilot Studio error: ${response.status}`);
  const data = await response.json();
  fldYaml.value = data.yaml;
}
*/

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

/**
 * Escape HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Display a status message in the status bar.
 * @param {string} message
 * @param {"loading"|"error"} type
 */
function showStatus(message, type) {
  statusBar.textContent = message;
  statusBar.className = `status-bar ${type}`;
}

/** Hide the status bar. */
function hideStatus() {
  statusBar.className = "status-bar";
}

// ---------------------------------------------------------------------------
// Event bindings
// ---------------------------------------------------------------------------

btnNew.addEventListener("click", openNew);
btnBack.addEventListener("click", closeDetail);
btnCancelDetail.addEventListener("click", closeDetail);
btnDelete.addEventListener("click", deleteRecord);
detailForm.addEventListener("submit", (e) => {
  e.preventDefault();
  saveRecord();
});
txtSearch.addEventListener("input", (e) => filterRecords(e.target.value));

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

init();
