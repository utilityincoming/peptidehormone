// Inspect the public props of control-owning components. Browser journeys check
// the resulting behavior separately; an unrelated string in JSX is not an API.
import ts from "typescript";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(
  config.config,
  ts.sys,
  process.cwd(),
);
const files = parsed.fileNames.filter(
  (file) => file.includes("/src/") && file.endsWith(".tsx"),
);
const program = ts.createProgram(files, parsed.options);
const checker = program.getTypeChecker();
const states = ["default", "hover", "focus-visible", "disabled", "empty"];
const rows = [];
const phaseOne = new Set([
  "SequenceViewer",
  "GlossaryTip",
  "HalfLifeCalculator",
  "AnalogComparer",
  "CyclePlanner",
  "MobileNav",
  "SearchDialog",
]);
const gateOne = process.argv.includes("--gate-one");

function stateNames(type, names = new Set()) {
  if (type.isUnion() || type.isIntersection()) {
    for (const part of type.types) stateNames(part, names);
  } else if (type.isStringLiteral()) {
    names.add(type.value);
  }
  return names;
}

for (const source of program.getSourceFiles()) {
  if (!files.includes(source.fileName)) continue;
  function visit(node) {
    if (
      ts.isFunctionDeclaration(node) ||
      ts.isArrowFunction(node) ||
      ts.isFunctionExpression(node)
    ) {
      const name =
        node.name?.getText(source) ||
        (ts.isVariableDeclaration(node.parent)
          ? node.parent.name.getText(source)
          : "");
      const body = node.body?.getText(source) || "";
      const ownsControl =
        /<(?:button|input|select|textarea|summary|dialog|GlossaryDisclosure)\b|\bon(?:Click|Change|KeyDown|Submit|PointerEnter|Focus)=/.test(
          body,
        );
      const fetches = /\bfetch\s*\(/.test(body);
      const rendersLink =
        source.fileName.includes("/src/components/") &&
        /<(?:Link|a)\b/.test(body);
      if (
        /^[A-Z]/.test(name) &&
        (ownsControl || rendersLink || fetches || phaseOne.has(name))
      ) {
        const props = node.parameters[0];
        const api = new Set();
        if (props) {
          for (const prop of checker.getTypeAtLocation(props).getProperties()) {
            api.add(prop.name);
            if (["state", "status", "interactionState"].includes(prop.name)) {
              stateNames(checker.getTypeOfSymbolAtLocation(prop, props), api);
            }
          }
        }
        // A component can publish selectors for its native DOM states as well
        // as controlled React props. The browser contracts exercise these selectors.
        const component = node.name && checker.getTypeAtLocation(node.name);
        const selectors = component?.getProperty("states");
        if (selectors) {
          for (const slot of checker
            .getTypeOfSymbolAtLocation(selectors, node)
            .getProperties()) {
            if (
              checker.getTypeOfSymbolAtLocation(slot, node).flags &
              ts.TypeFlags.StringLike
            )
              api.add(slot.name);
          }
        }
        const required =
          fetches || name === "SearchDialog"
            ? [...states, "loading", "error"]
            : states;
        rows.push({
          file: relative(process.cwd(), source.fileName),
          name,
          required,
          missing: required.filter((s) => !api.has(s)),
        });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}
if (gateOne) {
  const scoped = rows.filter((row) => phaseOne.has(row.name));
  if (
    scoped.length !== phaseOne.size ||
    scoped.some((row) => row.missing.length)
  ) {
    console.error(scoped);
    process.exitCode = 1;
  } else
    console.log(
      "All seven component APIs declare their states. The shared focus contract runs in Chromium.",
    );
} else {
  const dir = process.env.AUDIT_OUT || "test-results/ux";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "contracts.json"), JSON.stringify(rows, null, 2));
  console.log(rows.length + " interactive component APIs inspected");
  if (!rows.length || rows.some((row) => row.missing.length))
    process.exitCode = 1;
}
