// Grep the text of literals and JSX, excluding comments, operators and URLs.
import { readFileSync, readdirSync } from "node:fs";
import ts from "typescript";

const banned = /\b(?:unlock|supercharge|powerful|seamless|effortless|dive in|journey|cutting-edge|at the forefront|game-changing|revolutionary|everything you need|take it further|don't miss|try the agent|get started)\b|!/i;
let errors = 0;
function check(file, line, text) {
  const value = text.replace(/^<!--(?=[\s\S]*-->$)/, "").replace(/<!doctype html>|!important|\(\?!/gi,"").replace(/https?:\/\/[^\s"<>]+/g, "").replace(/&rsquo;|&apos;|&#39;|’/g,"'")
    .replace(/&#33;|&excl;/gi,"!").replace(/[‑‐]/g,"-").replace(/\s+/g," ");
  const hit = banned.exec(value) ?? /\beditorial team\b/i.exec(value);
  if (!hit) return;
  console.error(`${file}:${line} — ${hit[0]} in ${value.slice(Math.max(0,hit.index-24),hit.index+40)}`);
  errors++;
}
for (const name of readdirSync("src", { recursive:true })) {
  if (!/\.(tsx?|json)$/.test(name) || /\.test\.tsx?$/.test(name)) continue;
  const file = "src/" + name;
  const source = ts.createSourceFile(file,readFileSync(file,"utf8"),ts.ScriptTarget.Latest,true);
  function walk(node) {
    if (ts.isJsxText(node) || ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      if (ts.isJsxAttribute(node.parent) && ["className","href","src"].includes(node.parent.name.getText())) return;
      check(file,source.getLineAndCharacterOfPosition(node.pos).line+1,node.text);
    }
    ts.forEachChild(node,walk);
  }
  walk(source);
}
if (errors) process.exitCode=1;
else console.log("Voice check passed.");
