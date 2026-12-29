import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { vi } from "vitest";
import type { MagazineText } from "../../src/magazine/publish";
import { SITE } from "./local-worker";
import { randomNumbers } from "./study";
import type { Json, Side } from "./two-workers";

/** The texts the team wrote for the magazine. */
export const BANK = JSON.parse(readFileSync(join(SITE, "../content/magazine/bank.json"), "utf8")) as (MagazineText & {
  cat: string;
})[];
export const TOPIC_KEYS = [...new Set(BANK.map(({ key }) => key))];

export async function addBank(side: Side, used: Record<string, string> = {}) {
  await side.database.batch(
    BANK.map((text) =>
      side.sql(
        "INSERT INTO magazine_bank (key, lv, cat, data, by, used, created) VALUES (?,?,?,?,'editor',?,'2026-12-01T00:00:00.000Z')",
        text.key,
        text.lv,
        text.cat,
        JSON.stringify(text),
        used[text.key] ?? null,
      ),
    ),
  );
}

/** Pages of the German Wikipedia: news, «Schon gewusst?», the most read ones, texts and pictures. */
const NEWS = `|LINKLISTE=
<li>[[Ukrainekrieg]]</li>
|AUFZÄHLUNG=
*<!-- 17.12. -->Beide Kammern haben ein Gesetz zu [[Epstein-Akten#2026|Epstein-Akten]] beschlossen.
*<!-- 15.12. 22:45 -->Die [[Gewöhnliche Wespenbiene|Gewöhn&shy;liche Wespen&shy;biene]] ist zur [[Wildbiene des Jahres]] 2027 gewählt worden.
*Die '''Universität''' <small>(klein)</small> {{Vorlage}} in [[Datei:x.jpg]] [[Jena]] bekommt&nbsp;ein neues <i>Haus</i>.
}}`;
const KNOWN = `* Vom Gipfel des [[Gunung Inerie]] kann man eine Pyramide sehen.
* [[Bela Winkens]] wurde aus dem Ghetto Theresienstadt befreit.
* In [[Yehliu]] können Kerzen&shy;felsen bewundert werden.
* Ein Roman ohne Verweis steht in dieser Zeile und zählt nicht.
* [[Kurz]]`;
const TEXT = `${"Das ist ein langer sachlicher Text über Natur und Tiere. ".repeat(80)}\n\n\n\nEnde.\nWeblinks\nxyz`;
const MOST_READ = ["Alkoholfreies Bier", "Zugspitze", "Leere Seite", "Musik der Renaissance", "Kleines Bild"];
const picture = (title: string) => ({
  ...{ width: title.includes("Klein") ? 500 : 2000, height: 1300 },
  thumburl: "https://upload.wikimedia.org/t/960px-Foto.jpg",
  descriptionurl: "https://commons.wikimedia.org/wiki/File:Foto.jpg",
  extmetadata: { LicenseShortName: { value: "CC BY-SA 4.0" }, Artist: { value: "<a href='x'>Foto Person</a>" } },
});

interface Sent {
  host: string;
  body: Json;
}
/** Answers instead of the network: Wikipedia, and search engines with these states in turn. */
export function useNetwork(states: Record<string, number> = {}) {
  const sent: Sent[] = [];
  const known: string[] = [];
  vi.stubGlobal("fetch", async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.pathname === "/indexnow") {
      sent.push({ host: url.hostname, body: JSON.parse(String(init?.body)) });
      return new Response(null, { status: states[url.hostname] ?? 200 });
    }
    if (url.hostname !== "de.wikipedia.org") throw new Error(`no network in tests: ${url}`);
    known.push(url.href);
    const page = url.searchParams.get("page") ?? "";
    const title = url.searchParams.get("titles") ?? "";
    if (page.endsWith("/Aktuelles")) return Response.json({ parse: { wikitext: NEWS } });
    if (page.includes("Schon gewusst/")) return Response.json({ parse: { wikitext: KNOWN } });
    if (url.pathname.includes("/feed/featured/")) {
      return Response.json({ mostread: { articles: MOST_READ.map((normalized) => ({ titles: { normalized } })) } });
    }
    const pageOf = (fields: object) => Response.json({ query: { pages: [fields] } });
    const prop = url.searchParams.get("prop");
    if (prop === "pageimages") {
      return pageOf({ pageimage: title === "Jena" ? "Plan.svg" : `${title.split(" ")[0]}.jpg` });
    }
    if (prop === "imageinfo") return pageOf({ imageinfo: [picture(title)] });
    return title === "Leere Seite" ? new Response("busy", { status: 503 }) : pageOf({ extract: TEXT });
  });
  return { sent, known };
}

interface Message {
  role: string;
  content: string;
}
const SENTENCES = [
  "Viele Menschen in der Stadt kaufen am Samstag frisches Gemüse auf dem Markt.",
  "Die Preise sind im Winter etwas höher als im Sommer.",
  "Der Verkäufer erklärt den Kunden gern jede Sorte.",
  "Der Bäcker backt am Morgen Brot.",
  "Kinder probieren dort neue Früchte und nehmen ein Stück mit nach Hause.",
  "Abends räumen die Händler ihre Stände auf.",
];

/** A language model that writes, checks, annotates and explains; the same question at the same moment gets the same answer. */
export function readingModel(log: string[]) {
  const run = async (_: string, { messages }: { messages: Message[] }) => {
    // the new Worker sends the paragraphs without the spaces around them
    const [system = "", question = ""] = messages.map(({ content }) => content.replace(/\s+/g, " ").trim());
    log.push(`${system}\n${question}`);
    const random = randomNumbers(
      createHash("sha256").update(`${log.length}${system}${question}`).digest().readUInt32LE(),
    );
    const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)] as T;
    const mostly = <T>(usual: T, ...others: T[]) => (random() < 0.9 ? usual : pick(others));
    const respond = (answer: unknown) => ({ response: JSON.stringify(answer) });
    if (system.startsWith("You annotate")) {
      const unknown = [...question.matchAll(/([A-Za-zÄÖÜäöüß-]+)\[(\d+)\]/g)];
      const rows = unknown.map(([, word, place]) =>
        pick<unknown>([
          [Number(place), word, "Nomen", "die", `${word}en`, "", "", "معنى", "meaning"],
          [Number(place), "Markt", "Nomen", "das", "", "", "", "", ""],
          [Number(place), "", "Verb", "x", "", "gehen", "an", "يذهب", 7],
          [String(place), word],
          [999, word],
          "nichts",
        ]),
      );
      return random() < 0.1 ? { response: "keine Antwort" } : respond({ w: rows });
    }
    if (system.startsWith("You check")) {
      return respond(mostly<unknown>({ ok: true }, { ok: false, issues: ["neu", 5] }, {}, { ok: "ja" }));
    }
    if (system.startsWith("You make the study notes")) {
      const words = [...new Set(question.match(/[A-ZÄÖÜ][a-zäöüß]{4,}/g))];
      const count = mostly(words.length, 14, 3);
      const gloss = Array.from({ length: count }, (_, i) => [words[i % words.length], words[i], "der", "كلمة", "word"]);
      return respond({
        sum_ar: mostly("ملخص قصير عن السوق.", "summary", "ملخص 市场"),
        gloss: [...gloss, null, ["fehlt", "fehlt", "", "معنى", ""], [words[0], words[0], "", "word", ""]],
        gram: mostly({ t: "Perfekt", ar: "قاعدة", en: "rule", ex: "Beispiel" }, { t: "Perfekt" } as never),
        talk: mostly("Was kaufst du?", ""),
      });
    }
    const level = /CEFR ([ABC][12])/.exec(system)?.[1] ?? "";
    const sentences = mostly({ A1: 4, A2: 7, B1: 11, B2: 14, C1: 18 }[level] ?? 5, 2, 60);
    const paragraph = () => Array.from({ length: sentences }, () => pick(SENTENCES)).join(" ");
    const quiz = Array.from({ length: mostly(4, 2) }, () => ({
      ...{ q: "Was kaufen die Menschen?", a: mostly(pick([0, 1, 2]), 5), x: "Satz" },
      o: mostly(["Menschen", "Kunden Händler Früchte", "Markt"], ["Gemüse", "gemüse", "Brot"], ["a", "b", "c"]),
    }));
    const word = () => Array.from({ length: 7 }, () => pick([..."abdefgiklmnorstu"])).join("");
    const paras = mostly<unknown[]>([paragraph(), ` ${paragraph()} `, ""], [paragraph(), 5], [paragraph()]);
    const title = mostly(`${word()} ${word()}`, "Markt heute");
    return respond({ title, summary: "Kurz", paras, quiz, alt: mostly<unknown>("Ein Markt", 5) });
  };
  return { AI: { run } };
}
