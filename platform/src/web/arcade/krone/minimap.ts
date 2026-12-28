import { ISLANDS, type Place, SPIRES } from "./isles";
import type { Kingdom } from "./kingdom";
import { LOTS, riverAt, SITE, SITES } from "./terrain";

export const MAP_SIZE = 260;
const CENTRE = MAP_SIZE / 2;

/** The valley, or with the islands when the rider is far out or on the way there. */
export function drawMap(context: CanvasRenderingContext2D, { world, realm, destination }: Kingdom) {
  const isFarOut = Math.hypot(world.x, world.z) > 235 || destination >= SITE.islands;
  const scale = isFarOut ? 0.267 : 0.47;
  context.clearRect(0, 0, MAP_SIZE, MAP_SIZE);
  context.fillStyle = "#0c253ae0";
  context.fillRect(0, 0, MAP_SIZE, MAP_SIZE);
  function dot([x, z]: Place, radius: number, colour: string) {
    context.beginPath();
    context.arc(x * scale + CENTRE, z * scale + CENTRE, radius, 0, 2 * Math.PI);
    context.fillStyle = colour;
    context.fill();
  }
  dot([0, 0], 228 * scale, "#49634b");
  dot([0, 0], 40 * scale, "#796d46");
  for (const place of ISLANDS) dot(place, 64 * scale, "#5f805d");
  const { run } = world;
  if (run) {
    const [x = 0, z = 0] = ISLANDS[run.island] ?? [];
    for (const [i, [dx, dz]] of SPIRES.entries())
      dot([x + dx, z + dz], 5, run.isHintShown && run.next === i ? "#ffd452" : "#abedff");
  }
  for (let z = -210; z < 210; z += 5) for (const side of [-1, 1]) dot([side * riverAt(z), z], 4, "#316882");
  for (const [site, { place }] of SITES.entries())
    dot(place, site === destination ? 9 : 5, site === destination ? "#ffdc65" : "#d4edef");
  for (const [i, place] of LOTS.entries()) if (realm.lots[i]) dot(place, 4, "#fff0b7");
  for (const { x, z } of world.enemies) dot([x, z], 6, "#ff4545");
  if (!world.isMounted) dot([world.dragon.x, world.dragon.z], 6, "#7ae2ed");
  context.save();
  context.translate(CENTRE + world.x * scale, CENTRE + world.z * scale);
  context.rotate(world.heading);
  context.fillStyle = "white";
  context.beginPath();
  context.moveTo(0, -14);
  context.lineTo(-8, 8);
  context.lineTo(8, 8);
  context.fill();
  context.restore();
}
