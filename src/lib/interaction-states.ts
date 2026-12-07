// Public DOM selectors for the native states of a component's primary control.
// Data-dependent states use the selectors supplied by the component.
export function controlStates(control: string, empty: string) {
  return {
    default: control,
    hover: control + ":hover",
    "focus-visible": control + ":focus-visible",
    disabled: control + ":disabled",
    empty,
  };
}
