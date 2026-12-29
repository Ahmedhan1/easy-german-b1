import type { Brief, Draft } from "./writing";

const sentencesOf = (text: string) => text.split(/(?<=[.!?])\s+/).filter(Boolean);

/**
 * Local tests (AI_MOCK): the sentences of the brief with a word in front, so that no 12 of its words stay in a row.
 * «[mock-copy]» keeps them as they are and «[mock-unsure]» makes the fact check fail, to test those checks.
 */
export function mockArticle({ topic, facts }: Pick<Brief, "topic" | "facts">): Draft {
  const isCopy = facts.includes("[mock-copy]");
  const isUnsure = facts.includes("[mock-unsure]");
  const sentences = sentencesOf(facts.replace(/\[mock-[a-z]+\]\s*/g, ""));
  const written = sentences.map((sentence, index) =>
    isCopy || !index ? sentence : `${index % 2 ? "Außerdem" : "Und"}: ${sentence}`,
  );
  const half = Math.ceil(written.length / 2);
  return {
    ...{ title: topic, summary: sentences[0] ?? "", alt: topic },
    paras: [written.slice(0, half).join(" "), written.slice(half).join(" ")].filter(Boolean),
    quiz: sentences.slice(0, 3).map((sentence) => ({
      q: "Welcher Satz passt zum Text?",
      o: [sentence, "Das steht nicht im Text.", "Darüber spricht der Text nicht."],
      ...{ a: 0, x: "" },
    })),
    factcheck: isUnsure ? { ok: false, issues: ["a number is not in the brief"] } : { ok: true, issues: [] },
  };
}
