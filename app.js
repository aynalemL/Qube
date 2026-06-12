import { moduleOrder, modules } from "./js/content.js";
import { createDragController } from "./js/drag.js";
import { renderGame } from "./js/renderers.js";
import { createSpeaker } from "./js/speech.js";
import { isMutedFromUrl } from "./js/utils.js";

const state = {
  module: "qubee",
  matched: new Set(),
  totalStars: 0,
  animalLevel: 0
};

const els = {
  panel: document.querySelector("#gamePanel"),
  navButtons: document.querySelectorAll(".nav-button"),
  progressFill: document.querySelector("#progressFill"),
  starTrack: document.querySelector("#starTrack"),
  celebration: document.querySelector("#celebration"),
  soundButton: document.querySelector("#soundButton"),
  homeButton: document.querySelector("#homeButton")
};

const speak = createSpeaker({ muted: isMutedFromUrl() });
const drag = createDragController({
  speak,
  onMatch: handleMatch,
  onMiss: handleMiss
});

function render() {
  const data = currentModule();
  state.matched = new Set();
  els.panel.innerHTML = renderGame(data, state);
  updateProgress();
  drag.attach(els.panel);
  speak(currentVoice());
}

function handleMatch({ id, sayText }) {
  state.matched.add(id);
  state.totalStars += 1;
  updateProgress();
  cheer(sayText);

  if (currentModule().sorter) {
    setTimeout(nextAnimalLevel, 1050);
    return;
  }

  if (state.matched.size === currentModule().cards.length) {
    setTimeout(nextModule, 1050);
  }
}

function handleMiss() {
  const row = document.querySelector("#feedbackRow");
  row.textContent = "Irra deebi'i";
  speak("Irra deebi'i");
  setTimeout(() => {
    if (row.textContent === "Irra deebi'i") row.textContent = "";
  }, 900);
}

function cheer(word) {
  const row = document.querySelector("#feedbackRow");
  row.textContent = "Baay'ee gaarii!";
  speak(`${word}. Baay'ee gaarii!`);
  confetti();
}

function updateProgress() {
  const data = currentModule();
  const total = data.sorter ? data.levels.length : data.cards.length;
  const complete = data.sorter ? state.animalLevel + state.matched.size : state.matched.size;
  const percent = total ? Math.round((complete / total) * 100) : 0;

  els.progressFill.style.inlineSize = `${percent}%`;
  els.starTrack.textContent = "★".repeat(Math.min(state.totalStars, 9));
}

function nextAnimalLevel() {
  const data = modules.animals;
  if (state.animalLevel < data.levels.length - 1) {
    state.animalLevel += 1;
    render();
    return;
  }

  state.animalLevel = 0;
  nextModule();
}

function nextModule() {
  const current = moduleOrder.indexOf(state.module);
  state.module = moduleOrder[(current + 1) % moduleOrder.length];
  setActiveNav();
  render();
}

function setActiveNav() {
  els.navButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.module === state.module);
  });
}

function currentModule() {
  return modules[state.module];
}

function currentVoice() {
  const data = currentModule();
  if (data.sorter) return data.levels[state.animalLevel].prompt;
  return data.voice;
}

function confetti() {
  const colors = ["#39a56a", "#d84842", "#f5c84b", "#2878c8", "#16324f"];
  for (let i = 0; i < 32; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = `${8 + Math.random() * 16}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 160}ms`;
    els.celebration.appendChild(piece);
    setTimeout(() => piece.remove(), 1200);
  }
}

els.navButtons.forEach(button => {
  button.addEventListener("click", () => {
    const next = button.dataset.module;
    if (next === "animals" && state.module !== "animals") state.animalLevel = 0;
    state.module = next;
    setActiveNav();
    render();
  });
});

els.soundButton.addEventListener("click", () => speak(currentVoice()));
els.homeButton.addEventListener("click", () => {
  state.module = "qubee";
  state.animalLevel = 0;
  state.totalStars = 0;
  setActiveNav();
  render();
});

render();
