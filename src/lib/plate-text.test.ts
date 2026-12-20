import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { RetatrutidePropagation } from "../components/figure/RetatrutidePropagation";
import { OxytocinPropagation } from "../components/figure/OxytocinPropagation";

test("coordinate plates retain their complete server-rendered text alternatives", () => {
  const actual = [RetatrutidePropagation, OxytocinPropagation].map(Plate => {
    const html = renderToStaticMarkup(createElement(Plate));
    const body = html.split('figure-text-body">')[1].split("</div>")[0];
    return body.replaceAll("</p>", "\n").replaceAll("<p>", "") + "\n";
  }).join("");
  assert.equal(actual, readFileSync("src/lib/structures/plate-text.txt", "utf8"));
});
