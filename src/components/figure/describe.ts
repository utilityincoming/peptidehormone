import { Children, isValidElement, type ReactNode } from "react";

/** The first long aria-label in a figure's element tree: the description its
    diagram already carries, reused as the plate's text version. */
export function findDescription(node: ReactNode): string | undefined {
  let found: string | undefined;
  Children.forEach(node, (child) => {
    if (found || !isValidElement<{ "aria-label"?: unknown; children?: ReactNode }>(child)) return;
    const label = child.props["aria-label"];
    found = typeof label === "string" && label.length > 40 ? label : findDescription(child.props.children);
  });
  return found;
}

/** Linearize editorial tables without repeating interactive elements or IDs. */
export function figureTranscript(node: ReactNode): string {
  return Children.toArray(node).map(child => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    if (!isValidElement<{ children?: ReactNode; alt?: string; "aria-label"?: string; "aria-hidden"?: boolean | string }>(child)) return "";
    const props = child.props;
    if (props["aria-hidden"] === true || props["aria-hidden"] === "true") return "";
    const content = figureTranscript(props.children) || props["aria-label"] || props.alt || "";
    if (!content || typeof child.type !== "string") return content;
    if (["tr", "li", "div", "p", "caption"].includes(child.type)) return content + "\n";
    if (["th", "td"].includes(child.type)) return content + " · ";
    return content;
  }).join("").replace(/ · (?=\n|$)/g, "").replace(/\n+/g, "\n");
}
