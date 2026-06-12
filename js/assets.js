const icons = {
  letter: `<svg viewBox="0 0 90 90" aria-hidden="true"><rect x="9" y="9" width="72" height="72" rx="16" fill="#2878c8"/><path d="M28 66 43 23h8l15 43h-8l-3-10H39l-3 10h-8zm13-17h12l-6-18-6 18z" fill="#fff"/></svg>`,
  animal: `<svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="47" r="28" fill="#f5c84b"/><circle cx="24" cy="28" r="12" fill="#f5c84b"/><circle cx="66" cy="28" r="12" fill="#f5c84b"/><circle cx="35" cy="43" r="4" fill="#16324f"/><circle cx="55" cy="43" r="4" fill="#16324f"/><path d="M37 59c5 5 11 5 16 0" fill="none" stroke="#16324f" stroke-width="5" stroke-linecap="round"/></svg>`,
  body: `<svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="24" r="15" fill="#8d5a3b"/><path d="M25 85V53c0-10 8-18 20-18s20 8 20 18v32" fill="#39a56a"/><path d="M29 56 12 73M61 56l17 17" stroke="#8d5a3b" stroke-width="10" stroke-linecap="round"/></svg>`,
  dog: `<svg class="animal-art" viewBox="0 0 140 140" aria-hidden="true"><path d="M35 54c-13-20-3-34 18-22 12-7 24-7 36 0 21-12 31 2 18 22v22c0 28-17 45-36 45S35 104 35 76V54z" fill="#bd7a43"/><path d="M44 49c-9-9-14-13-17-9-4 6 4 20 12 24" fill="#7b4629"/><path d="M96 49c9-9 14-13 17-9 4 6-4 20-12 24" fill="#7b4629"/><circle cx="55" cy="68" r="6" fill="#16324f"/><circle cx="85" cy="68" r="6" fill="#16324f"/><path d="M70 78 61 89h18z" fill="#4c2f20"/><path d="M54 96c10 9 22 9 32 0" fill="none" stroke="#16324f" stroke-width="6" stroke-linecap="round"/></svg>`,
  cat: `<svg class="animal-art" viewBox="0 0 140 140" aria-hidden="true"><path d="M42 45 34 18l28 16c6-2 10-2 16 0l28-16-8 27c9 9 14 21 14 36 0 27-19 43-42 43S28 108 28 81c0-15 5-27 14-36z" fill="#f0a24a"/><circle cx="55" cy="72" r="6" fill="#16324f"/><circle cx="85" cy="72" r="6" fill="#16324f"/><path d="M70 80 62 88h16z" fill="#6d3c20"/><path d="M59 98c7 6 15 6 22 0" fill="none" stroke="#16324f" stroke-width="5" stroke-linecap="round"/><path d="M35 84H15M38 95H18M105 84h20M102 95h20" stroke="#16324f" stroke-width="4" stroke-linecap="round"/></svg>`,
  cow: `<svg class="asset" viewBox="0 0 100 100" aria-hidden="true"><rect x="18" y="35" width="58" height="37" rx="14" fill="#fff"/><path d="M30 35c2-9 10-14 18-9 9-5 17 0 19 9" fill="#b8693b"/><circle cx="38" cy="50" r="5" fill="#16324f"/><circle cx="58" cy="50" r="5" fill="#16324f"/><path d="M42 63h12" stroke="#16324f" stroke-width="4" stroke-linecap="round"/><path d="M25 74v11M69 74v11" stroke="#6f4025" stroke-width="8" stroke-linecap="round"/><path d="M63 32 82 20M33 32 14 20" stroke="#6f4025" stroke-width="6" stroke-linecap="round"/></svg>`,
  lion: `<svg class="asset" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="49" r="33" fill="#c9872f"/><circle cx="50" cy="49" r="23" fill="#f5c84b"/><circle cx="41" cy="46" r="4" fill="#16324f"/><circle cx="59" cy="46" r="4" fill="#16324f"/><path d="M43 60c5 4 9 4 14 0" fill="none" stroke="#16324f" stroke-width="4" stroke-linecap="round"/><path d="M50 52 45 57h10z" fill="#8d4c22"/></svg>`,
  bird: `<svg class="asset" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 58c18-30 43-30 60 0-17 18-42 18-60 0z" fill="#46b6da"/><circle cx="58" cy="45" r="4" fill="#16324f"/><path d="M78 51 94 44 80 61z" fill="#f5c84b"/><path d="M40 62c-7 7-15 9-25 7 5-9 12-14 23-15" fill="#2878c8"/></svg>`,
  word: `<svg class="asset" viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="18" width="72" height="64" rx="14" fill="#fff4c7"/><path d="M30 39h40M30 53h31M30 67h24" stroke="#16324f" stroke-width="7" stroke-linecap="round"/></svg>`
};

export function svgIcon(kind) {
  return icons[kind] || icons.word;
}

export function bodyFigure() {
  return `
    <svg viewBox="0 0 210 300" aria-hidden="true">
      <circle cx="105" cy="58" r="38" fill="#8d5a3b"/>
      <circle cx="91" cy="55" r="5" fill="#16324f"/>
      <circle cx="119" cy="55" r="5" fill="#16324f"/>
      <path d="M92 75c9 8 17 8 26 0" fill="none" stroke="#16324f" stroke-width="5" stroke-linecap="round"/>
      <path d="M65 128c0-29 18-48 40-48s40 19 40 48v94H65z" fill="#39a56a"/>
      <path d="M70 138 34 196M140 138l36 58" stroke="#8d5a3b" stroke-width="18" stroke-linecap="round"/>
      <path d="M86 222v48M124 222v48" stroke="#245f44" stroke-width="18" stroke-linecap="round"/>
      <path d="M66 126h78" stroke="#fff" stroke-width="7" opacity=".7"/>
    </svg>
  `;
}
