const jsonInput = document.getElementById("jsonInput");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.style.color = isError ? "#b91c1c" : "#047857";
}

function loadEditor() {
  const puzzle = window.ConnectionsConfig.getActivePuzzle();
  jsonInput.value = JSON.stringify(puzzle, null, 2);
  setStatus("Loaded puzzle JSON.");
}

function savePuzzle() {
  try {
    const parsed = JSON.parse(jsonInput.value);
    window.ConnectionsConfig.writeStoredPuzzle(parsed);
    jsonInput.value = JSON.stringify(parsed, null, 2);
    setStatus("Saved. Open the game to play this puzzle.");
  } catch (error) {
    setStatus(`Could not save: ${error.message}`, true);
  }
}

function resetPuzzle() {
  window.ConnectionsConfig.clearStoredPuzzle();
  loadEditor();
  setStatus("Reset to default puzzle.");
}

saveBtn.addEventListener("click", savePuzzle);
resetBtn.addEventListener("click", resetPuzzle);

loadEditor();
