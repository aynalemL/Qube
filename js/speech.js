export function createSpeaker({ muted = false } = {}) {
  return function speak(text) {
    if (muted || !text || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.82;
    utterance.pitch = 1.08;
    utterance.lang = "om-ET";
    window.speechSynthesis.speak(utterance);
  };
}
