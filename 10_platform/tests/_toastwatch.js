// PQ-21 regression helper: watch every toast the page shows and report any visible button or link it covers
// (a toast must never sit over a control the player needs). Works across page loads.
module.exports = async function watchToasts(p) {
  const seen = [], hits = [];
  await p.exposeFunction('__ddToast', (r) => { seen.push(r.text); if (r.over.length) hits.push(`${r.text} over ${r.over.join(', ')}`); });
  await p.addInitScript(() => {
    const check = (t) => requestAnimationFrame(() => requestAnimationFrame(() => {
      const a = t.getBoundingClientRect(); if (!a.width) return;
      const over = [...document.querySelectorAll('button, a[href], [role=button], input, select, textarea')].filter((e) => {
        if (e === t || t.contains(e)) return false; const b = e.getBoundingClientRect(); if (!b.width || !b.height) return false;
        const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity === 0) return false;
        return a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      }).map((e) => (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30));
      window.__ddToast({ text: t.textContent.trim().slice(0, 40), over });
    }));
    new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains('toast')) check(n); })
      .observe(document, { childList: true, subtree: true });
  });
  return { seen, hits };
};
