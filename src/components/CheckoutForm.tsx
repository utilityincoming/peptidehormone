"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { track } from "@vercel/analytics";

// Embedded Stripe Checkout form for the Research Pass. Stripe.js is loaded
// from js.stripe.com (never bundled — PCI requirement); the `dahlia` build
// provides initCheckoutFormSdk.

const APPEARANCE = {
  theme: "stripe",
  labels: "auto",
  inputs: "spaced",
  variables: {
    borderRadius: "4px",
    colorBackground: "#ffffff",
    colorDanger: "#df1b41",
    colorPrimary: "#0570de",
    colorSuccess: "#00c853",
    colorText: "#30313d",
    fontFamily: "default",
    fontSizeBase: "16px",
    spacingUnit: "4px",
  },
};

/* Minimal typing for the beta Checkout Form SDK surface we use. */
interface CheckoutForm {
  mount(selector: string): void;
  on(event: "confirm", handler: (event: unknown) => void): void;
}
interface CheckoutSdk {
  createForm(opts: { layout: "expanded" }): CheckoutForm;
  loadActions(): Promise<
    | {
        type: "success";
        actions: { confirm(opts: { formConfirmEvent: unknown }): Promise<{ type: "success" | "error"; error?: { message?: string } }> };
      }
    | { type: "error"; error: unknown }
  >;
}
interface StripeJs {
  initCheckoutFormSdk(opts: { clientSecret: Promise<string>; appearance: typeof APPEARANCE }): CheckoutSdk;
}
declare global {
  interface Window {
    Stripe?: (key: string, opts?: { betas?: string[] }) => StripeJs;
  }
}

export default function CheckoutForm() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paid, setPaid] = useState(false);
  const [available, setAvailable] = useState(false);
  const started = useRef(false);
  useEffect(() => { track("checkout_viewed"); }, []);

  useEffect(() => {
    if (!ready || started.current) return;
    started.current = true;

    (async () => {
      try {
        const response = await fetch("/api/create-checkout-session", { method: "POST" });
        const data = await response.json();
        if (!data.client_secret || !data.publishableKey || !window.Stripe) {
          setError(data.error || "Checkout is unavailable.");
          return;
        }
        const stripe = window.Stripe(data.publishableKey, { betas: ["custom_checkout_payment_form_1"] });
        const clientSecret = Promise.resolve(data.client_secret);
        const checkout = stripe.initCheckoutFormSdk({ clientSecret, appearance: APPEARANCE });
        const form = checkout.createForm({ layout: "expanded" });
        form.mount("#checkout-form");

        const loadActionsResult = await checkout.loadActions();
        if (loadActionsResult.type === "success") {
          setAvailable(true);
          form.on("confirm", async (event) => {
            try {
              const result = await loadActionsResult.actions.confirm({ formConfirmEvent: event });
              if (result?.type === "success") {
                setError(null);
                setPaid(true);
                // A full page load after payment, so the success page renders fresh from the server.
                // eslint-disable-next-line @next/next/no-location-assign-relative-destination
                window.location.assign("/research/pass/success");
              } else if (result?.error?.message) {
                setError(result.error.message);
              }
            } catch (err) {
              console.error("Payment confirmation error:", err);
              setError("Payment status could not be confirmed. Check your receipt before trying again.");
            }
          });
        } else {
          setError("Could not load the payment form. Reload this page to try again.");
        }
      } catch (err) {
        console.error(err);
        setError("Could not start checkout. Please try again.");
      }
    })();
  }, [ready]);

  return (
    <>
      <Script src="https://js.stripe.com/dahlia/stripe.js" strategy="afterInteractive" onReady={() => setReady(true)} onError={() => setError("The payment form could not load. Check your connection and reload this page.")} />
      {paid && <a href="/research/pass/success">Check payment and view your code</a>}
      {!paid && !available && !error && <p role="status" data-checkout-loading>Loading payment form…</p>}
      <div id="checkout-form" aria-disabled={!available || paid} inert={!available || paid} className="rounded-2xl bg-white p-4" hidden={paid} />
      {error && <p data-checkout-error role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </>
  );
}

CheckoutForm.states = {
  default: "#checkout-form",
  hover: "#checkout-form:hover",
  "focus-visible": "#checkout-form:focus-within",
  disabled: "#checkout-form[inert]",
  empty: "#checkout-form:empty",
  loading: "[data-checkout-loading]",
  error: "[data-checkout-error]",
};
