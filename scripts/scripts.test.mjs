import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const run = (script, args, cwd = here) => spawnSync(process.execPath, [path.join(here, script), ...args], { cwd, encoding: "utf8" });
const tmp = (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "design-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};

test("scanner passes clean markup", (t) => {
  const dir = tmp(t);
  fs.writeFileSync(path.join(dir, "ok.html"), '<h1>Bread at 7, every morning</h1>\n<a href="/order">Order</a>\n');
  const r = run("design-scan.mjs", [], dir);
  assert.equal(r.status, 0, r.stdout);
});

for (const [rule, line] of [
  ["palette", '<p class="text-gray-500">Hi</p>'],
  ["gradients", "a { background: linear-gradient(red, blue); }"],
  ["slop-icons", '<i data-lucide="sparkles"></i>'],
  ["slop-icons", "<ShieldCheck />"],
  ["fake-copy", "<p>A seamless experience</p>"],
  ["fake-copy", "<p>Elevate your workflow</p>"],
  ["fake-status", "<p>All systems operational</p>"],
  ["dead-links", '<a href="#">Docs</a>'],
  ["fake-button", '<div onClick={go}>Go</div>'],
]) test(`scanner fails on ${rule}: ${line}`, (t) => {
  const dir = tmp(t);
  fs.writeFileSync(path.join(dir, "bad.html"), line);
  const r = run("design-scan.mjs", ["bad.html"], dir);
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, new RegExp(`\\[FAIL\\] ${rule} `));
});

test("scanner never reports success when it checked nothing", (t) => {
  const dir = tmp(t);
  assert.equal(run("design-scan.mjs", [], dir).status, 2);
  assert.equal(run("design-scan.mjs", ["typo.html"], dir).status, 2);
});

test("starter tokens pass contrast, and a weak text color fails", (t) => {
  const file = path.join(here, "../assets/tokens.css");
  const good = run("contrast-check.mjs", [file]);
  assert.equal(good.status, 0, good.stdout);
  const weak = path.join(tmp(t), "weak.css");
  fs.writeFileSync(weak, fs.readFileSync(file, "utf8").replace("--text-3: #666666", "--text-3: #bbbbbb"));
  assert.equal(run("contrast-check.mjs", [weak]).status, 1);
});
