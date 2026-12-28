/**
 * Parts of the existing student app that most visits never open (interview simulator, Train to Hire, kids' course, C1 book)
 * are taken out of the first page load: index.html loses their script tags, and app.js loads them when they are needed.
 * The menu shows their names from the start, so these are read out here and written into app.js.
 */
const PARTS = {
  interview: { create: "DDInterview", files: ["avatar/photo.js", "interview.js"] },
  hire: { create: "DDHire", files: ["hire.js"] },
  kids: { create: "DDKids", files: ["kids.js"], style: "kids.css" },
  book: { create: "DDC1Book", files: ["c1book.js"] },
} as const;
const LANGUAGES = ["ar", "en", "de"] as const;

interface Labels {
  label: string;
  labelX: string;
}

/** The name and the line about a part, from the part itself: it is created once without a page. */
function labelsOf(create: string, code: string, language: string): Labels {
  const anything: unknown = new Proxy(() => "", {
    get: (_, key) => (key === Symbol.toPrimitive ? () => "" : anything),
  });
  const window: Record<string, unknown> = { addEventListener: () => {} };
  const run = new Function("window", "document", "addEventListener", "localStorage", code);
  run(window, anything, () => {}, { getItem: () => null, setItem: () => {} });
  const part = window[create] as (context: object) => Labels;
  const text = (value: unknown) => String(value ?? "");
  const { label, labelX } = part({
    lang: language,
    esc: text,
    icon: () => "",
    top: text,
    kit: anything,
    V: anything,
    ent: {},
    uid: 0,
  });
  if (!label || !labelX) throw new Error(`${create} has no name in "${language}"`);
  return { label, labelX };
}

function replaceOnce(code: string, place: string | RegExp, by: string): string {
  const found = code.match(
    typeof place === "string" ? new RegExp(place.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g") : new RegExp(place, "g"),
  );
  if (found?.length !== 1) throw new Error(`This place in app.js was not found once: ${place}`);
  return code.replace(place, () => by);
}

/** @param read reads a script of the student app as it is in the repository */
export function withLaterScripts(page: string, app: string, read: (file: string) => string) {
  const addresses: Record<string, string[]> = {};
  const styles: Record<string, string> = {};
  const labels: Record<string, Record<string, Labels>> = {};
  let html = page;
  for (const [name, { create, files, ...part }] of Object.entries(PARTS)) {
    if ("style" in part) {
      const tag = new RegExp(
        `<link rel="stylesheet" href="([^"]*/${part.style.replace(".", "\\.")}\\?v=\\w+)">\\n?`,
      ).exec(html);
      if (!tag?.[1]) throw new Error(`app/index.html: ${part.style} was not found`);
      html = html.replace(tag[0], "");
      styles[name] = tag[1];
    }
    addresses[name] = files.map((file) => {
      const tag = new RegExp(`<script src="(${file.replace(".", "\\.")}\\?v=\\w+)"></script>\\n?`).exec(html);
      if (!tag?.[1]) throw new Error(`app/index.html: ${file} was not found`);
      html = html.replace(tag[0], "");
      return tag[1];
    });
    const code = read(files[files.length - 1] ?? "");
    labels[name] = Object.fromEntries(LANGUAGES.map((language) => [language, labelsOf(create, code, language)]));
  }

  let code = app;
  const later = `
  const PARTS = ${JSON.stringify(addresses)}, STYLES = ${JSON.stringify(styles)}, PART_LABELS = ${JSON.stringify(labels)}, PART = {};
  // the start page of a child; it is called directly, because the app shows one view at a time
  let childHome = () => DD.on(DK.load()).then((x) => x.view());
  const script = (src) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.async = false; s.onload = ok; s.onerror = () => { s.remove(); no(new TypeError("Failed to fetch " + src)); }; document.head.append(s); });
  // without its look a part can still be used
  const sheet = (href) => new Promise((ok) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; l.onload = l.onerror = ok; document.head.append(l); });
  // a part that could not be loaded is asked for again the next time
  const part = (name, create) => PART[name] || (PART[name] = Promise.all([STYLES[name] && sheet(STYLES[name]), ...PARTS[name].map(script)]).then(create).catch((e) => { PART[name] = null; throw e; }));
`;
  const creations: [string, keyof typeof PARTS][] = [
    ["DI", "interview"],
    ["DH", "hire"],
    ["DK", "kids"],
    ["DC", "book"],
  ];
  for (const [variable, name] of creations) {
    const line = new RegExp(`  const ${variable} = (window\\.${PARTS[name].create}\\(.*\\));\\n`);
    const creation = line.exec(code)?.[1];
    if (!creation) throw new Error(`app.js: ${PARTS[name].create} is not created where it was`);
    const first = variable === "DI" ? later : "";
    code = replaceOnce(
      code,
      line,
      `${first}  const ${variable} = { ...PART_LABELS.${name}[lang], load: () => part("${name}", () => ${creation}) };\n`,
    );
  }
  code = replaceOnce(code, "DI.views.interview(id);", "DD.on(DI.load()).then((x) => x.views.interview(id));");
  code = replaceOnce(code, "DH.view(id, step);", "DD.on(DH.load()).then((x) => x.view(id, step));");
  code = replaceOnce(code, "DK.view(id, step);", "DD.on(DK.load()).then((x) => x.view(id, step));");
  code = replaceOnce(code, "DC.view(n, pg);", "DD.on(DC.load()).then((x) => x.view(n, pg));");
  code = replaceOnce(code, "views.home = () => DK.view();", "views.home = () => childHome();");
  const card = 'V.insertAdjacentHTML("beforeend", DK.parentCard())';
  code = replaceOnce(code, card, `await DK.load().then((x) => ${card.replace("DK.", "x.")}, () => {});`);
  // the list of the books shows the C1 book of a student who has the level or has begun it
  code = replaceOnce(
    code,
    "DDMyBooks.extra = () => { const it = DC.item();",
    `const c1 = ENT.all || (ENT.levels || []).includes("C1") || Object.keys(DL.kit.P.book || {}).length ? await DC.load().catch(() => null) : null;
  DDMyBooks.extra = () => { const it = c1 && c1.item();`,
  );
  return { html, code };
}
