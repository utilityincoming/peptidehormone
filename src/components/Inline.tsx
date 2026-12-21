import { Children, Fragment, type ReactNode } from "react";

export function Inline({ children }: { children: ReactNode }) {
  return Children.toArray(children).map((child, index) =>
    <Fragment key={index}>{index > 0 && " "}{child}</Fragment>);
}
