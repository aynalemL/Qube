export const modules = {
  qubee: {
    title: "Qubee",
    subtitle: "A -> a",
    voice: "Qubee A",
    icon: "letter",
    targets: [
      { id: "a", label: "a", accepts: "A" },
      { id: "b", label: "b", accepts: "B" },
      { id: "c", label: "c", accepts: "C" }
    ],
    cards: [
      { id: "A", label: "A", kind: "letter", say: "A" },
      { id: "B", label: "B", kind: "letter", say: "B" },
      { id: "C", label: "C", kind: "letter", say: "C" }
    ]
  },
  animals: {
    title: "Bineensota",
    subtitle: "Fakkii irratti jecha harkisi",
    voice: "Bineensota",
    icon: "animal",
    sorter: true,
    levels: [
      { animal: "dog", word: "Saree", distractor: "Adurree", prompt: "Saree" },
      { animal: "cat", word: "Adurree", distractor: "Saree", prompt: "Adurree" },
      { animal: "lion", word: "Leenca", distractor: "Simbira", prompt: "Leenca" }
    ]
  },
  body: {
    title: "Qaama",
    subtitle: "Ija, gurra, harka",
    voice: "Qaama namaa",
    icon: "body",
    body: true,
    targets: [
      { id: "eye", label: "Ija", accepts: "ija" },
      { id: "ear", label: "Gurra", accepts: "gurra" },
      { id: "hand", label: "Harka", accepts: "harka" }
    ],
    cards: [
      { id: "ija", label: "Ija", kind: "word", say: "Ija" },
      { id: "gurra", label: "Gurra", kind: "word", say: "Gurra" },
      { id: "harka", label: "Harka", kind: "word", say: "Harka" }
    ]
  }
};

export const moduleOrder = Object.keys(modules);
