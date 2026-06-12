export function createDragController({ onMatch, onMiss, speak }) {
  let drag = null;

  function attach(root = document) {
    root.querySelectorAll(".drag-card").forEach(card => {
      card.addEventListener("pointerdown", startDrag);
      card.addEventListener("click", () => speak(card.dataset.say));
    });
  }

  function startDrag(event) {
    const card = event.currentTarget;
    if (card.classList.contains("hidden")) return;

    event.preventDefault();
    card.setPointerCapture(event.pointerId);

    const rect = card.getBoundingClientRect();
    const clone = card.cloneNode(true);
    clone.classList.add("floating");
    clone.style.setProperty("--float-w", `${rect.width}px`);
    clone.style.setProperty("--float-h", `${rect.height}px`);
    document.body.appendChild(clone);
    card.classList.add("hidden");

    drag = {
      card,
      clone,
      id: card.dataset.card,
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top
    };

    moveFloating(event.clientX, event.clientY);
    window.addEventListener("pointermove", dragMove);
    window.addEventListener("pointerup", endDrag);
  }

  function dragMove(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    moveFloating(event.clientX, event.clientY);
    markReady(event.clientX, event.clientY);
  }

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;

    const target = findTarget(event.clientX, event.clientY);
    document.querySelectorAll(".target").forEach(el => el.classList.remove("ready"));

    if (target && target.dataset.target === drag.id) {
      completeMatch(target);
    } else {
      resetCard();
      onMiss();
    }

    window.removeEventListener("pointermove", dragMove);
    window.removeEventListener("pointerup", endDrag);
  }

  function moveFloating(x, y) {
    drag.clone.style.setProperty("--float-x", `${x - drag.offsetX}px`);
    drag.clone.style.setProperty("--float-y", `${y - drag.offsetY}px`);
  }

  function markReady(x, y) {
    document.querySelectorAll(".target").forEach(el => el.classList.remove("ready"));
    const target = findTarget(x, y);
    if (target) target.classList.add("ready");
  }

  function findTarget(x, y) {
    return [...document.querySelectorAll(".target:not(.matched)")].find(target => {
      const rect = target.getBoundingClientRect();
      const growX = rect.width * 0.25;
      const growY = rect.height * 0.25;
      return x >= rect.left - growX
        && x <= rect.right + growX
        && y >= rect.top - growY
        && y <= rect.bottom + growY;
    });
  }

  function completeMatch(target) {
    const { card, clone, id } = drag;
    const sayText = card.dataset.say;

    clone.remove();
    card.remove();
    target.classList.add("matched");
    target.textContent = sayText;
    drag = null;

    onMatch({ id, sayText, target });
  }

  function resetCard() {
    const { card, clone } = drag;
    clone.animate([
      { transform: clone.style.transform, opacity: 1 },
      { transform: "scale(.7)", opacity: 0 }
    ], { duration: 180, easing: "ease-out" });
    setTimeout(() => clone.remove(), 180);
    card.classList.remove("hidden");
    drag = null;
  }

  return { attach };
}
