const boardEl = document.getElementById("board");
const solvedGroupsEl = document.getElementById("solvedGroups");
const messageEl = document.getElementById("message");
const titleEl = document.getElementById("title");
const subtitleEl = document.getElementById("subtitle");
const mistakesLeftEl = document.getElementById("mistakesLeft");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const newGameBtn = document.getElementById("newGameBtn");

let puzzle;
let cards;
let selectedIds;
let solvedGroupIds;
let mistakes;
let gameOver;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function buildCards(activePuzzle) {
  const allCards = [];
  activePuzzle.groups.forEach((group, groupIndex) => {
    group.words.forEach((word, wordIndex) => {
      allCards.push({
        id: `${groupIndex}-${wordIndex}`,
        word,
        groupIndex
      });
    });
  });
  return shuffle(allCards);
}

function setMessage(text, type = "info") {
  messageEl.textContent = text;
  messageEl.dataset.type = type;
}

function updateMistakesUi() {
  mistakesLeftEl.textContent = `${mistakes} / ${puzzle.maxMistakes}`;
}

function toggleCardSelection(cardId) {
  if (gameOver) return;
  if (selectedIds.has(cardId)) {
    selectedIds.delete(cardId);
  } else {
    if (selectedIds.size >= 4) return;
    selectedIds.add(cardId);
  }
  renderBoard();
}

function renderBoard() {
  boardEl.innerHTML = "";
  cards.forEach((card) => {
    if (solvedGroupIds.has(card.groupIndex)) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "card";
    if (selectedIds.has(card.id)) {
      button.classList.add("selected");
    }
    button.textContent = card.word;
    button.addEventListener("click", () => toggleCardSelection(card.id));
    boardEl.appendChild(button);
  });
}

function renderSolvedGroups(showAll = false) {
  solvedGroupsEl.innerHTML = "";
  puzzle.groups.forEach((group, groupIndex) => {
    if (!showAll && !solvedGroupIds.has(groupIndex)) return;

    const box = document.createElement("article");
    box.className = "solved-group";
    const label = document.createElement("h2");
    label.textContent = group.label;
    const words = document.createElement("p");
    words.textContent = group.words.join(" • ");
    box.append(label, words);
    solvedGroupsEl.appendChild(box);
  });
}

function checkWinCondition() {
  if (solvedGroupIds.size === puzzle.groups.length) {
    gameOver = true;
    setMessage("Perfect. You solved all groups.", "success");
    renderBoard();
    return true;
  }
  return false;
}

function submitSelection() {
  if (gameOver) return;
  if (selectedIds.size !== 4) {
    setMessage("Select exactly 4 cards.", "error");
    return;
  }

  const picked = cards.filter((card) => selectedIds.has(card.id));
  const groupIndex = picked[0].groupIndex;
  const correct = picked.every((card) => card.groupIndex === groupIndex);

  if (correct) {
    solvedGroupIds.add(groupIndex);
    selectedIds.clear();
    renderSolvedGroups();
    renderBoard();
    if (!checkWinCondition()) {
      setMessage("Nice. Group found.", "success");
    }
    return;
  }

  mistakes += 1;
  updateMistakesUi();
  setMessage("Not a match.", "error");

  if (mistakes >= puzzle.maxMistakes) {
    gameOver = true;
    selectedIds.clear();
    renderSolvedGroups(true);
    renderBoard();
    setMessage("Game over. All groups are shown above.", "error");
  }
}

function clearSelection() {
  selectedIds.clear();
  renderBoard();
}

function startGame() {
  puzzle = window.ConnectionsConfig.getActivePuzzle();
  titleEl.textContent = puzzle.title;
  subtitleEl.textContent = puzzle.subtitle;
  cards = buildCards(puzzle);
  selectedIds = new Set();
  solvedGroupIds = new Set();
  mistakes = 0;
  gameOver = false;

  updateMistakesUi();
  setMessage("Select 4 cards, then submit.", "info");
  renderSolvedGroups();
  renderBoard();
}

submitBtn.addEventListener("click", submitSelection);
clearBtn.addEventListener("click", clearSelection);
newGameBtn.addEventListener("click", startGame);

startGame();
