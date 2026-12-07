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

const nativeControls = new Set(["button", "input", "select", "textarea", "summary", "dialog", "a", "Link"]);
function inspectBody(body) {
  const tags = new Set();
  let events = false;
  let fetches = false;
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      tags.add(node.tagName.getText());
      events ||= node.attributes.properties.some(prop => ts.isJsxAttribute(prop) && /^on[A-Z]/.test(prop.name.getText()));
    }
    if (ts.isCallExpression(node) && node.expression.getText() === "fetch") fetches = true;
    ts.forEachChild(node, visit);
  }
  if (body) visit(body);
  return { tags, events, fetches };
}

for (const source of program.getSourceFiles()) {
  if (!files.includes(source.fileName)) continue;
  // Local helpers such as Palette and Th are exercised through the public
  // widget that renders them. Keep them in the inventory with that owner.
  const moduleSymbol = checker.getSymbolAtLocation(source);
  const exported = new Set(moduleSymbol ? checker.getExportsOfModule(moduleSymbol).flatMap(symbol =>
    symbol.declarations ?? []
  ) : []);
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
      if (!/^[A-Z]/.test(name)) {
        ts.forEachChild(node, visit);
        return;
      }
      const binding = ts.isVariableDeclaration(node.parent) ? node.parent : node;
      const component = binding.name && checker.getTypeAtLocation(binding.name);
      const selectors = component?.getProperty("states");
      const { tags, events, fetches } = inspectBody(node.body);
      if (events || fetches || selectors || phaseOne.has(name) || [...tags].some(tag => nativeControls.has(tag))) {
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
        const behavior = events || fetches || selectors || phaseOne.has(name);
        const publicWidget = exported.has(binding) || selectors;
        const required =
          fetches || name === "SearchDialog"
            ? [...states, "loading", "error"]
            : states;
        const kind = behavior && publicWidget ? "widget" : behavior ? "helper" : "native markup";
        rows.push({
          file: relative(process.cwd(), source.fileName),
          name,
          children: [...tags].filter(tag => /^[A-Z]/.test(tag)),
          kind,
          required: kind === "native markup" ? [] : required,
          missing: kind === "native markup" ? [] : required.filter((s) => !api.has(s)),
        });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}
// Each private control must have an owning widget with the required states.
function widgetOwners(child, visited = new Set()) {
  if (visited.has(child)) return [];
  visited.add(child);
  const parents = rows.filter(r => r.file === child.file && r.children.includes(child.name));
  return parents.flatMap(r => r.kind === "widget" ? [r] : widgetOwners(r, visited));
}
for (const row of rows.filter(r => r.kind === "helper")) {
  const owners = widgetOwners(row);
  if (owners.length) {
    row.owner = owners.map(r => r.name).join(", ");
    row.missing = row.required.filter(s => owners.some(r => !r.required.includes(s) || r.missing.includes(s)));
  }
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
  const failures = rows.filter(row => row.missing.length);
  for (const row of failures) console.error(row.file, row.name, row.missing.join(", "));
  if (!rows.length || failures.length) process.exitCode = 1;
}
