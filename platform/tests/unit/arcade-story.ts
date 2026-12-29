import { expect, it } from "vitest";
import { newKey, readJson, setUpArcade, start } from "./arcade-local";
import { ask, both, change, compareData, current, type Json, PAYING, PREVIEW } from "./two-workers";

interface Option {
  id: string;
  ok?: boolean;
  keep?: boolean;
}
interface Beat {
  id: string;
  kind: string;
  need?: number;
  hot?: Option;
  spots?: Option[];
  opts?: Option[];
  answer?: string[];
  accept?: string[];
  hint?: unknown;
  timeout?: string;
}

export const testStory = (game: string) => {
  setUpArcade({ inMemory: true });
  const { episodes } = readJson<{ episodes: { id: string }[] }>(`${game}/index.json`);
  const act = (ep: string, name: string, more: Json = {}) =>
    ask("/api/me/arcade/life/act", {
      user: PREVIEW,
      body: { game, ep, act: name, idem: newKey(), level: "A2.1", ...more },
    });

  /** What a player can do at a beat; `turn` varies the choices from episode to episode. */
  function movesAt(beat: Beat, turn: number): [string, Json][] {
    const options = beat.opts ?? [];
    const choice = options[turn % Math.max(1, options.length)]?.id;
    const wrong: Record<string, string> = {
      quiz: options.find(({ ok }) => !ok)?.id ?? "",
      order: "x,y",
      type: "falsch",
    };
    const right: Record<string, string> = {
      quiz: options.find(({ ok }) => ok)?.id ?? "",
      order: beat.answer?.join() ?? "",
      type: `${beat.accept?.[0]?.toUpperCase()}!`,
    };
    const look = [...(beat.spots ?? []), ...(beat.hot ? [beat.hot] : [])].map(
      ({ id }) => ["inspect", { id }] as [string, Json],
    );
    switch (beat.kind) {
      case "talk":
        return [
          ...options.filter(({ keep }) => keep).map(({ id }) => ["say", { id }] as [string, Json]),
          ["say", { id: options.filter(({ keep }) => !keep)[turn % 2]?.id ?? choice }],
        ];
      case "decide":
        return [["decide", { id: choice }]];
      case "timed":
        return [["decide", turn % 2 ? { id: beat.timeout, late: true } : { id: choice }]];
      case "quiz":
      case "order":
      case "type": {
        const mistakes = Array.from({ length: turn % 4 }, () => ["answer", { id: wrong[beat.kind] }] as [string, Json]);
        return [["hint", {}], ...mistakes, ["answer", { id: turn % 4 === 3 ? "_reveal" : right[beat.kind] }]];
      }
      case "recap":
        return [["finish", {}]];
      default:
        return [["next", { at: "elsewhere" }], ...look, ["next", {}]];
    }
  }

  it("runs the same through every episode", { timeout: 60_000 }, async () => {
    expect((await act(episodes[0]?.id ?? "", "next")).status).toBe(409);
    let turn = 0;
    for (const { id: ep } of episodes) {
      const { beats } = readJson<{ beats: Beat[] }>(`${game}/${ep}/episode.json`);
      await start(PREVIEW, game, ep);
      let state = {} as { ep?: Record<string, { i: number; done: boolean }> };
      for (let steps = 0; steps < 200 && !state.ep?.[ep]?.done; steps++) {
        const beat = beats[state.ep?.[ep]?.i ?? 0] as Beat;
        for (const [name, more] of movesAt(beat, turn)) {
          const result = await act(ep, name, more);
          if (result.status === 200) state = result.body.state as typeof state;
          if (result.body.error === "money")
            state = (await act(ep, "decide", { id: beat.opts?.at(-1)?.id })).body.state as typeof state;
        }
        turn++;
      }
      expect(state.ep?.[ep]?.done, ep).toBe(true);
      await compareData();
      // a new day for both: the old server counts the steps in a table, the new one with the life
      await change("DELETE FROM hits");
      const lives = game === "last60" ? "l60_state" : "life_state";
      await current().sql(`UPDATE ${lives} SET state = json_set(state, '$.trail.window', 0)`).run();
    }
    await both(`/api/me/arcade/life?game=${game}`, { user: PREVIEW });
    await both("/api/me/arcade/life/reset", { user: PREVIEW, body: { game } });
  });

  it("refuses what is not part of the game", async () => {
    const [{ id: ep } = { id: "" }] = episodes;
    await start(PREVIEW, game, ep);
    expect((await act(ep, "fly")).status).toBe(400);
    expect((await act(ep, "next", { idem: "short" })).status).toBe(400);
    expect((await act("nowhere", "next")).status).toBe(404);
    for (const name of ["inspect", "say", "decide", "finish", "answer", "hint"]) {
      expect((await act(ep, name, { id: "nothing" })).status).toBe(409);
    }
    expect((await both("/api/me/arcade/life/act", { user: PREVIEW, body: "no json" })).status).toBe(413);
    expect((await both("/api/me/arcade/life/reset", { user: PAYING, body: { game } })).status).toBe(403);
  });
};
