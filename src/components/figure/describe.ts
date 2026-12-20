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
