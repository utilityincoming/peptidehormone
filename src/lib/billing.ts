// Server only, including middleware. Redeploy after changing this value.
export function billingEnabled(env = process.env) {
  return env.BILLING_ENABLED === "true";
}
