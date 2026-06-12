import { bodyFigure, svgIcon } from "./assets.js";
import { shuffle } from "./utils.js";

export function renderGame(data, state) {
  return `
    <section class="prompt-card">
      <div class="prompt-icon">${svgIcon(data.icon)}</div>
      <div>
        <h1 class="prompt-title">${data.title}</h1>
        <p class="prompt-subtitle">${data.subtitle}</p>
      </div>
    </section>
    ${renderActivity(data, state)}
    <section class="feedback-row" id="feedbackRow"></section>
  `;
}

function renderActivity(data, state) {
  if (data.sorter) return renderAnimalSorter(data, state);
  if (data.body) return renderBodyGame(data);
  return renderGridGame(data);
}

function renderGridGame(data) {
  return `
    <section class="play-area">
      <div class="target-grid">
        ${data.targets.map(targetTemplate).join("")}
      </div>
      <div class="card-tray">
        ${shuffle(data.cards).map(cardTemplate).join("")}
      </div>
    </section>
  `;
}

function renderAnimalSorter(data, state) {
  const level = data.levels[state.animalLevel];
  const options = shuffle([
    { id: level.word, label: level.word, kind: "wordChoice", say: level.word, tone: "correct" },
    { id: level.distractor, label: level.distractor, kind: "wordChoice", say: level.distractor, tone: "distractor" }
  ]);

  return `
    <section class="play-area animal-sorter">
      <div
        class="target animal-drop"
        data-target="${level.word}"
        data-slot="${level.animal}"
        aria-label="${level.prompt}"
      >
        ${svgIcon(level.animal)}
      </div>
      <div class="animal-options">
        ${options.map(cardTemplate).join("")}
      </div>
    </section>
  `;
}

function renderBodyGame(data) {
  return `
    <section class="play-area character-board">
      <div class="body-figure">
        ${bodyFigure()}
        ${data.targets.map(target => targetTemplate(target, "body-target")).join("")}
      </div>
      <div class="card-tray body-tray">
        ${shuffle(data.cards).map(cardTemplate).join("")}
      </div>
    </section>
  `;
}

function targetTemplate(target, extra = "") {
  return `<div class="target ${extra}" data-target="${target.accepts}" data-slot="${target.id}">${target.label}</div>`;
}

function cardTemplate(card) {
  const content = card.kind === "letter"
    ? `<span class="letter">${card.label}</span>`
    : card.kind === "wordChoice"
      ? `<span>${card.label}</span>`
      : `${svgIcon(card.kind)}<span>${card.label}</span>`;

  const typeClass = card.kind === "letter" ? "letter-card" : "word-card";
  const choiceClass = card.kind === "wordChoice" ? " word-choice" : "";
  const toneClass = card.tone ? ` ${card.tone}` : "";

  return `
    <button
      class="drag-card ${typeClass}${choiceClass}${toneClass}"
      data-card="${card.id}"
      data-say="${card.say}"
      aria-label="${card.label}"
    >
      ${content}
    </button>
  `;
}
