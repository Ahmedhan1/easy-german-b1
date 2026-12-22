// Practice only the vocabulary already earned in this episode. No extra game session or server writes.
window.arcadeRecall = (host, words) => {
  const lang = window.I18N?.lang || "ar";
  const [title, next, again, result] = {
    ar: ["تحدّي الذاكرة", "التالي", "حاول مرة أخرى", "صحيح من أول مرة"],
    en: ["Recall challenge", "Next", "Play again", "right on the first try"],
    de: ["Wortschatzrunde", "Weiter", "Noch einmal", "direkt richtig"]
  }[lang];
  const pairs = new Map(), meanings = new Set();
  for (const w of words) {
    const meaning = (lang === "ar" ? w.ar : w.en) || w.en;
    if (!w.de || !meaning || meanings.has(meaning) || pairs.has(w.de)) continue;
    pairs.set(w.de, meaning);
    meanings.add(meaning);
  }
  if (pairs.size < 3) return;
  const shuffle = values => {
    const a = [...values];
    for (let i = a.length - 1; i; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const panel = document.createElement("details");
  panel.className = "recall";
  panel.innerHTML = '<summary></summary><div role="status" tabindex="-1"></div><div class="choices"></div>';
  panel.firstChild.textContent = title;
  host.append(panel);
  const prompt = panel.querySelector('[role="status"]'), choices = panel.lastChild;
  const button = (text, action) => {
    const b = document.createElement("button");
    b.className = "abtn ghost";
    b.type = "button";
    b.dir = "auto";
    b.textContent = text;
    b.onclick = action;
    choices.append(b);
    return b;
  };
  let queue, count, mistakes;
  function reset() {
    queue = shuffle(pairs.keys()).slice(0, 6);
    count = queue.length;
    mistakes = new Set();
    draw();
  }
  function draw() {
    choices.replaceChildren();
    if (!queue.length) {
      prompt.textContent = (count - mistakes.size) + "/" + count + " · " + result;
      button(again, reset);
    } else {
      const word = queue.shift(), correct = pairs.get(word);
      prompt.textContent = word;
      prompt.dir = "auto";
      const options = shuffle([...meanings].filter(x => x !== correct)).slice(0, 2);
      for (const option of shuffle([correct, ...options])) {
        button(option, () => {
          const right = option === correct;
          if (!right) { mistakes.add(word); queue.push(word); }
          prompt.textContent = (right ? "✓ " : "✗ ") + word + " · " + correct;
          choices.replaceChildren();
          button(next, draw).focus();
        });
      }
    }
    if (panel.open) prompt.focus();
  }
  reset();
};
