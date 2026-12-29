// Runs in every page of the student app before its scripts (suite_setup.cjs). The app keeps its voice to itself; the suites
// ask and replace it through window.DSpeak, as they always did. The rules (which recording belongs to a sentence) come from
// public/test/speak.js, which the pronunciation page uses; its list of recordings loads with the page.
(load) => {
  if (!location.pathname.startsWith('/app/')) return;
  let rules, player; const idle = new Audio();
  const known = () => (rules ??= (() => { const w = { addEventListener() {} }, own = player; load(w); player = own; return w.DSpeak; })());
  const Plain = window.Audio;
  window.Audio = function (...a) { const e = new Plain(...a); player ??= e; return e; };
  window.Audio.prototype = Plain.prototype;
  const voice = window.DSpeak = { get el() { return player ?? idle; } };
  for (const name of ['has', 'split', 'key', 'VO', 'ready']) Object.defineProperty(voice, name, { get: () => known()[name] });
  addEventListener('DOMContentLoaded', () => known().ready);
  addEventListener('dd:speak', (e) => { if (!voice.speak) return; e.preventDefault(); voice.speak(e.detail.lines, e.detail.rate, { onEnd: e.detail.onEnd }); });
}
