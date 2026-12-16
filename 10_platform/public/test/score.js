// dabei Deutsch – Einstufungstest: the level decision (pure; the test page and tests/placement_score.js use the same code).
// Conservative by design, after the pass rules of Goethe and telc (a module counts from 60 %), but stricter, because a
// placement that is too high costs the student more than one that is too low:
//  · guessing is taken out: a 3-option question is right by chance one time in three, richtig/falsch one time in two; a level
//    is judged on the score above chance ("corrected"), not on the raw share of right answers
//  · a level is SECURE only with enough evidence (≥ 6 questions at that level, ≥ 3 of them grammar), at least 60 % above
//    chance overall (≈ 73 % raw with 3 options), and every skill tested at that level (grammar, reading, listening) at
//    ≥ 60 % raw: one weak skill keeps the level open, as a failed module does in the exam
//  · levels are cumulative: a level counts only when every level below it is secure (or was not reached by the test at all
//    because a harder level was passed first – the test then checks the floor, see test.js)
//  · nearly there is not there: a level that is partly reached (≥ 30 % above chance) makes the result «A2+», never «B1»
//  · writing confirms the level: from A2 up the text must be at least at that level (enough words, linked sentences);
//    if it is missing or too thin the result goes one step down (B1 → A2+)
//  · the online test gives at most B2. C1/C2 and every certificate come only from the trainer review (speaking included).
(function (root) {
  const LV = ["A1", "A2", "B1", "B2"];
  const SECURE = 0.6, PARTIAL = 0.3, SKILL_RAW = 0.6, MIN_N = 6, MIN_G = 3;
  // share above chance: (right − expected by guessing) / (all − expected by guessing), 0…1
  function corrected(items) {
    if (!items.length) return null;
    const right = items.filter((x) => x.ok).length, chance = items.reduce((a, x) => a + 1 / Math.max(2, x.n || 3), 0);
    return Math.max(0, Math.min(1, (right - chance) / Math.max(1e-9, items.length - chance)));
  }
  const raw = (items) => (items.length ? items.filter((x) => x.ok).length / items.length : null);
  const pct = (v) => (v == null ? null : Math.round(v * 100));
  // writing indicator 0–100 (as before): length against the task, linking words, sentence length
  const CONNECT = /\b(weil|dass|obwohl|wenn|als|damit|deshalb|trotzdem|außerdem|aber|denn|sondern|jedoch|während|nachdem|bevor|ob|zum Beispiel|meiner Meinung nach|einerseits|andererseits)\b/gi;
  function writingOf(text, min) {
    const t = String(text || ""), words = (t.match(/\p{L}+/gu) || []).length, conns = (t.match(CONNECT) || []).length, sentences = Math.max(1, (t.match(/[.!?]+/g) || []).length);
    const ind = Math.min(100, Math.round(Math.min(1, words / (min || 50)) * 60 + Math.min(25, conns * 5) + (words / sentences >= 7 ? 15 : 7)));
    return { words, conns, sentences, ind };
  }
  // the writing confirms level i when it was written for a task at level ≥ i, is long enough and links sentences
  function writingConfirms(i, W) {
    if (i < 1) return true;                                  // A1 rests on the receptive skills
    if (!W || W.taskLevel == null || W.taskLevel < i) return false;
    if (i === 1) return W.words >= 0.75 * W.min && W.ind >= 50;
    return W.words >= W.min && W.conns >= 2 && W.ind >= 60;
  }
  /**
   * @param {{ g: any[], r: any[], h: any[], writing?: { text: string, min: number, taskLevel: number, mins?: number[] }, books?: Record<string, number> }} S
   *   g/r/h: answered questions { lv, ok, n (options), topic? }; a skipped question is a wrong one.
   */
  function decide(S) {
    const all = [...S.g.map((x) => ({ ...x, sk: "g" })), ...S.r.map((x) => ({ ...x, sk: "r" })), ...S.h.map((x) => ({ ...x, sk: "h" }))];
    const byLv = {}, why = [];
    LV.forEach((lv, i) => {
      const it = all.filter((x) => x.lv === lv);
      if (!it.length) { byLv[lv] = null; return; }
      const skills = {};
      for (const sk of ["g", "r", "h"]) { const s = it.filter((x) => x.sk === sk); if (s.length >= 2) skills[sk] = pct(raw(s)); }
      const c = corrected(it), ng = it.filter((x) => x.sk === "g").length, enough = it.length >= MIN_N && ng >= MIN_G;
      const weakSkill = Object.entries(skills).filter(([, p]) => p < SKILL_RAW * 100).map(([k]) => k);
      const state = enough && c >= SECURE && !weakSkill.length ? "secure" : c >= PARTIAL && it.length >= 3 ? "partial" : "open";
      byLv[lv] = { n: it.length, p: pct(raw(it)), c: pct(c), skills, state, enough, weak: weakSkill };
      if (state !== "secure" && it.length) why.push(`${lv}: ${!enough ? "too few questions" : c < SECURE ? `${pct(c)} % above chance (needs ${SECURE * 100})` : "weak skill " + weakSkill.join(",")}`);
    });
    // a level counts when it is secure, or – when the test only checked it briefly because a harder level came first – when
    // it has at least 3 questions with two thirds right, no weak skill, and the level above shows real evidence (partly
    // reached or counted). The result is the highest level that counts with every level below it counting as well.
    const floorOk = (b) => !!b && (b.state === "secure" || (b.n >= 3 && b.p >= 66 && !b.weak.length));
    const counts = LV.map(() => false);
    for (let i = LV.length - 1; i >= 0; i--) {
      const b = byLv[LV[i]], above = byLv[LV[i + 1]];
      counts[i] = !!b && (b.state === "secure" || (floorOk(b) && !!above && (above.state !== "open" || counts[i + 1])));
    }
    let lvl = -1;
    for (let i = 0; i < LV.length && counts[i]; i++) lvl = i;
    if (LV.slice(lvl + 1).some((l) => byLv[l] && byLv[l].state === "secure")) why.push("a higher level was answered well, but a lower level was not: the lower result counts");
    let plus = lvl + 1 < LV.length && !!byLv[LV[lvl + 1]] && byLv[LV[lvl + 1]].state !== "open";
    if (lvl < 0) plus = !!byLv.A1 && byLv.A1.state === "partial";
    // writing: from A2 up the text has to carry the level
    const W = S.writing ? { ...writingOf(S.writing.text, S.writing.min), min: S.writing.min, taskLevel: S.writing.taskLevel } : null;
    let capped = false;
    // a task above the level being confirmed (the routing climbed on lucky guesses) is measured against that level's own
    // length: a 56-word A2 email written for a B1 task (80 words) still carries A2, never more (taskLevel ≥ i stays)
    const mins = S.writing && S.writing.mins, Wat = (i) => (W && mins && W.taskLevel > i && mins[i] && mins[i] < W.min ? { ...writingOf(S.writing.text, mins[i]), min: mins[i], taskLevel: W.taskLevel } : W);
    if (lvl >= 1 && !writingConfirms(lvl, Wat(lvl))) { lvl--; plus = true; capped = true; }   // one step: writing is one skill of four
    if (capped) why.push("writing does not yet carry the level");
    const overall = lvl < 0 ? "A1" : LV[lvl];
    const label = lvl < 0 ? (plus ? "A1 (Einstieg)" : "unter A1") : overall + (plus ? "+" : "");
    // where to start: the next level from its first book (with «+»: its second book); below A1: A1.1
    const books = S.books || { A1: 5, A2: 6, B1: 7, B2: 5 };
    let start;
    if (lvl < 0) start = `A1.${plus && byLv.A1 && byLv.A1.c >= 50 ? 2 : 1}`;
    else if (lvl === LV.length - 1) start = `B2.${byLv.B2 && byLv.B2.c >= 85 && !capped ? 4 : 3}`;
    else start = `${LV[lvl + 1]}.${plus ? Math.min(2, books[LV[lvl + 1]] || 1) : 1}`;
    return { level: lvl, overall, label, plus, start, byLv, writing: W, why, rule: "v2" };
  }
  const api = { decide, corrected, writingOf, writingConfirms, LV, SECURE, PARTIAL, SKILL_RAW, MIN_N, MIN_G };
  if (typeof module === "object" && module.exports) module.exports = api; else root.DDScore = api;
})(typeof window !== "undefined" ? window : globalThis);
