import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { RetatrutidePropagation, RetatrutideRelay } from "../components/figure/RetatrutidePropagation";
import { OxytocinPropagation, OxytocinRelay } from "../components/figure/OxytocinPropagation";

test("coordinate plates retain their complete server-rendered text alternatives", () => {
  const actual = [RetatrutidePropagation, RetatrutideRelay, OxytocinPropagation, OxytocinRelay].map(Plate => {
    const html = renderToStaticMarkup(createElement(Plate, { n: "01" }));
    const body = html.split('figure-text-body">')[1].split("</div>")[0];
    return body.replaceAll("</p>", "\n").replaceAll("<p>", "");
  }).join("\n");
  assert.equal(actual, readFileSync("src/lib/structures/plate-text.txt", "utf8"));
});

test("rendered plate fragments and successive SVG labels have one separating space", () => {
  const text = (plate: typeof OxytocinRelay) =>
    renderToStaticMarkup(createElement(plate, { n: "01" })).replace(/<[^>]+>/g, "");
  assert.match(text(OxytocinPropagation), /285 modelled/);
  assert.match(text(RetatrutidePropagation), /at 3\.2 units/);
  assert.match(text(OxytocinRelay), /Membrane IP₃ Ca²⁺/);
});
