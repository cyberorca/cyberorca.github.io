import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "./kit/iso-kit.mjs";
import { poolCard, projection } from "./pool.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const light = process.argv.includes("--light");
const P = projection();

// The browser page runs the same pool.mjs: drop its import and exports, give it the inlined kit as `k`.
const kitSource = readFileSync(join(HERE, "kit/iso-kit.mjs"), "utf8").replace(/^export /gm, "");
const poolSource = readFileSync(join(HERE, "pool.mjs"), "utf8")
  .replace(/^import \* as k from .*$/m, "")
  .replace(/^export /gm, "");
const names = Object.keys(await import("./kit/iso-kit.mjs"));
const script = `${kitSource}
const k = { ${names.join(", ")} };
${poolSource}
mountPool(document.querySelector(".iso-stage"), { P: ${JSON.stringify(P)} });
`;

const out = light ? "connection-pool-light.html" : "connection-pool.html";
writeFileSync(join(HERE, out), k.pageHtml({ title: "Connection pool", theme: light ? "light" : "dark", body: poolCard(P), script }));
console.log("wrote", out);
