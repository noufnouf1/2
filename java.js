let pairs = [];
let englishWords = [];
let germanWords = [];

let selectedEnglish = null;
let selectedGerman = null;

let currentIndex = 0;
const WORDS_PER_ROUND = 5;

// Load CSV
fetch("./words.csv")
  .then(response => response.text())
  .then(text => {
    const lines = text.trim().split("\n");

    lines.forEach((line, index) => {
      const parts = line.split(",");
      if (parts.length < 2) return;

      pairs.push({
        english: parts[0].trim(),
        german: parts[1].trim(),
        id: index
      });
    });

    loadRound();
  });

// Load 5 words
function loadRound() {
  englishWords = pairs.slice(currentIndex, currentIndex + WORDS_PER_ROUND);
  germanWords = pairs.slice(currentIndex, currentIndex + WORDS_PER_ROUND);

  englishWords.sort(() => Math.random() - 0.5);
  germanWords.sort(() => Math.random() - 0.5);

  selectedEnglish = null;
  selectedGerman = null;

  display();
}

// Display words
function display() {
  const english = document.getElementById("english");
  const germany = document.getElementById("germany");

  english.innerHTML = "";
  germany.innerHTML = "";

  englishWords.forEach(pair => {
    const div = document.createElement("div");
    div.className = "container";
    div.textContent = pair.english;
    div.dataset.id = pair.id;
    div.onclick = () => selectEnglish(div);
    english.appendChild(div);
  });

  germanWords.forEach(pair => {
    const div = document.createElement("div");
    div.className = "container";
    div.textContent = pair.german;
    div.dataset.id = pair.id;
    div.onclick = () => selectGerman(div);
    germany.appendChild(div);
  });
}

// Select left word
function selectEnglish(div) {
  if (selectedEnglish) selectedEnglish.style.background = "";
  selectedEnglish = div;
  div.style.background = "#ffe6f0";
  checkMatch();
}

// Select right word
function selectGerman(div) {
  if (selectedGerman) selectedGerman.style.background = "";
  selectedGerman = div;
  div.style.background = "#ffe6f0";
  checkMatch();
}

// Check match
function checkMatch() {
  if (!selectedEnglish || !selectedGerman) return;

  if (selectedEnglish.dataset.id === selectedGerman.dataset.id) {
    selectedEnglish.style.background = "#166816ff";
    selectedGerman.style.background = "#166816ff";
  } else {
    selectedEnglish.style.background = "#e11e1eff";
    selectedGerman.style.background = "#e11e1eff";
  }

  selectedEnglish = null;
  selectedGerman = null;
}

// Next 5 words button
const shuffleBtn = document.getElementById("shuffle");
shuffleBtn.addEventListener("click", () => {
  currentIndex += WORDS_PER_ROUND;

  if (currentIndex >= pairs.length) {
    currentIndex = 0;
  }

  loadRound();
});



