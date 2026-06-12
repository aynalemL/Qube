export function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function isMutedFromUrl() {
  return new URLSearchParams(window.location.search).has("mute");
}
