import { forget, read, writeText } from "../../lib/storage";
import { type Campaign, checkedCampaign } from "./campaign";

/** All of this is practice on this device. It never changes the points of an account. */
const STARS_KEY = "dd.drache.chronicle.v1";
const WAYS_KEY = `${STARS_KEY}.story`;
const HIGH_KEY = "dd.drache.high";
const device = () => localStorage;

const save = (key: string, value: number | number[]) => writeText(device, key, JSON.stringify(value));

export const loadCampaign = () => checkedCampaign(read(device, STARS_KEY), read(device, WAYS_KEY));
export function saveCampaign({ stars, ways }: Campaign) {
  save(STARS_KEY, stars);
  save(WAYS_KEY, ways);
}
export const canSave = () => {
  save(`${STARS_KEY}.test`, 1);
  const isThere = read(device, `${STARS_KEY}.test`) === 1;
  forget(device, `${STARS_KEY}.test`);
  return isThere;
};
export const highScore = () => Number(read<number>(device, HIGH_KEY)) || 0;
export const saveHighScore = (score: number) => save(HIGH_KEY, Math.max(score, highScore()));
