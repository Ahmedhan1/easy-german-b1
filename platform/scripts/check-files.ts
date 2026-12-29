/** The last step of a build: no page may ask for a file of the existing site that the build left out. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { isMediaPath } from "../src/edge/media-paths";

const ROOT = join(import.meta.dir, "..");
const [WEB, BUILT, EXISTING] = [join(ROOT, "src/web"), join(ROOT, "dist"), join(ROOT, "../10_platform/public")];
const ADDRESS = /["'`(]((?:\/[\w@.-]+)+\.\w+)/g;

const filesOf = (folder: string, names: RegExp) =>
  readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((name) => names.test(name))
    .map((name) => join(folder, name));
const isLeftOut = (address: string) =>
  !isMediaPath(address) && existsSync(join(EXISTING, address)) && !existsSync(join(BUILT, address));

const files = [...filesOf(WEB, /\.(?:tsx?|css|html)$/), ...filesOf(BUILT, /\.(?:html|css)$/)];
const missing = files.flatMap((file) =>
  [...readFileSync(file, "utf8").matchAll(ADDRESS)]
    .map(([, address = ""]) => address)
    .filter(isLeftOut)
    .map((address) => `${address} (${relative(ROOT, file)})`),
);
if (missing.length) throw new Error(`left out of the build, but still asked for:\n${missing.join("\n")}`);
console.log(`${files.length} files ask for nothing that was left out`);
