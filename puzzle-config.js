const CONNECTIONS_STORAGE_KEY = "connections_custom_puzzle_v1";

const DEFAULT_PUZZLE = {
  title: "Connections Aryayh addition",
  subtitle: "Pick four words that share a connection.",
  maxMistakes: 6,
  groups: [
    {
      label: "Aryoosh likes",
      words: ["Mexican food", "Vibe coding", "Monkeys", "Cheese"]
    },
    {
      label: "Aryoosh HATES grrr",
      words: ["Sirens", "Beetroot", "Mondays", "Itchy patuei"]
    },
    {
      label: "____Bubu",
      words: ["La", "Lei", "Baba", "Honey"]
    },
    {
      label: "Schnitzel",
      words: ["Schnitzel", "Shnizel", "Snichel", "Schiszel"]
    }
  ]
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function isValidPuzzle(value) {
  if (!value || typeof value !== "object") return false;
  if (!Array.isArray(value.groups) || value.groups.length !== 4) return false;

  for (const group of value.groups) {
    if (!group || typeof group.label !== "string") return false;
    if (!Array.isArray(group.words) || group.words.length !== 4) return false;
    if (group.words.some((word) => typeof word !== "string" || !word.trim())) return false;
  }

  return true;
}

function readStoredPuzzle() {
  try {
    const raw = localStorage.getItem(CONNECTIONS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return isValidPuzzle(parsed) ? parsed : null;
  } catch (_error) {
    return null;
  }
}

function writeStoredPuzzle(puzzle) {
  if (!isValidPuzzle(puzzle)) {
    throw new Error("Puzzle must contain exactly 4 groups with exactly 4 words each.");
  }
  localStorage.setItem(CONNECTIONS_STORAGE_KEY, JSON.stringify(puzzle));
}

function clearStoredPuzzle() {
  localStorage.removeItem(CONNECTIONS_STORAGE_KEY);
}

function getActivePuzzle() {
  const stored = readStoredPuzzle();
  return stored ? deepClone(stored) : deepClone(DEFAULT_PUZZLE);
}

window.ConnectionsConfig = {
  storageKey: CONNECTIONS_STORAGE_KEY,
  defaultPuzzle: deepClone(DEFAULT_PUZZLE),
  isValidPuzzle,
  readStoredPuzzle,
  writeStoredPuzzle,
  clearStoredPuzzle,
  getActivePuzzle
};
