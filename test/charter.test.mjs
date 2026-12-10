// The ha-* charter: no filled button (the card has no text button: its rows and hero open the event, its status pill
// is a tinted state chip), tiles with a 10 px radius.
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

const RULES = [...source.matchAll(/([^{}`;]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim().replace(/\s+/g, " "), m[2]]);
const rule = (sel) => RULES.filter(([s]) => s.split(",").map((x) => x.trim()).includes(sel)).map(([, d]) => d).join(";");
const FILLED = /background(?:-color)?:\s*(?!transparent|none|color-mix\(in srgb, var\([^)]*\)\s*(?:[0-8]|10)%, transparent\))[^;]+/;

test("charter: no filled button, tiles with a 10 px radius", () => {
  for (const [sel, decl] of RULES.filter(([s]) => /\.btn\b|(^|[\s,])button\b/.test(s))) assert.doesNotMatch(decl, FILLED, sel);
  assert.match(rule(".tile"), /border-radius: 10px/);
  assert.match(rule(".layout-tiles .tile"), /border-radius: 10px/);
});
