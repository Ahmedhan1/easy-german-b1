// A short public sample. Load only the selected recording, after a user gesture.
(() => {
  const lang = document.documentElement.lang;
  const labels = {
    ar: ["اسمع الجملة", "وقف الصوت", "الجملة التالية", "الصوت مش متاح دلوقتي"],
    de: ["Satz anhören", "Audio stoppen", "Nächster Satz", "Audio nicht verfügbar"],
    en: ["Listen to the sentence", "Stop audio", "Next sentence", "Audio unavailable"]
  }[lang] || [];
  const lines = [
    ["hbd748f92", "Ich bin nach Berlin gefahren.", "سافرت لبرلين.", "I travelled to Berlin."],
    ["h4f0a69db", "Wir sind mit dem Zug von Berlin gekommen.", "جينا بالقطر من برلين.", "We came from Berlin by train."],
    ["h04eff7b8", "Am Abend fahren wir zurück nach Berlin.", "هنرجع برلين بالليل.", "In the evening we’re going back to Berlin."]
  ];
  const $ = id => document.getElementById(id);
  const play = $("samplePlay"), next = $("sampleNext");
  const sample = play.closest(".sample");
  for (const event of ["focusin", "pointerdown","click"]) {
    sample.addEventListener(event, () => { sample.dataset.started = "true"; }, { once:true });
  }
  let at = 0, audio;
  function stop() {
    if (audio) audio.pause();
    audio = null;
    play.setAttribute("aria-label", labels[0]);
    play.setAttribute("aria-pressed", "false");
    play.querySelector("path").setAttribute("d", "M7 4v16l13-8z");
    $("sampleProgress").style.width = "0";
  }
  function show() {
    stop();
    $("sampleCount").textContent = "BERLIN   /   0" + (at + 1) + " — 03";
    $("sampleText").textContent = lines[at][1];
    $("sampleMeaning").textContent = lang === "de" ? "" : lines[at][lang === "ar" ? 2 : 3];
  }
  play.onclick = () => {
    if (audio) return stop();
    show();
    const current = audio = new Audio("/voice/" + lines[at][0] + ".mp3");
    play.setAttribute("aria-label", labels[1]);
    play.setAttribute("aria-pressed", "true");
    play.querySelector("path").setAttribute("d", "M5 5h14v14H5z");
    current.ontimeupdate = () => {
      if (current === audio && current.duration) $("sampleProgress").style.width = 100 * current.currentTime / current.duration + "%";
    };
    current.onended = () => { if (current === audio) stop(); };
    current.onerror = () => { if (current === audio) { stop(); $("sampleMeaning").textContent = labels[3]; } };
    current.play().catch(current.onerror);
  };
  next.setAttribute("aria-label", labels[2]);
  next.onclick = () => { at = (at + 1) % lines.length; show(); };
  window.addEventListener("pagehide", stop);
  show();
})();
