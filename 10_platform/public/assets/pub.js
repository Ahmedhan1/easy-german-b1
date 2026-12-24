// plays a recorded example on the open grammar pages (the files are static: /voice/<key>.mp3)
(() => {
  let a = null, on = null;
  const stop = () => { if (a) a.pause(); if (on) on.classList.remove("on"); on = null; };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".say"); if (!b) return;
    const same = b === on; stop(); if (same) return;
    a = new Audio("/voice/" + b.dataset.v + ".mp3"); on = b; b.classList.add("on");
    a.onended = a.onerror = stop; a.play().catch(stop);
  });
})();
