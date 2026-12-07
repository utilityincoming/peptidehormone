"use client";

import { controlStates } from "@/lib/interaction-states";
import { useEffect, useRef, useState } from "react";
import SectionNavLink from "@/components/SectionNavLink";
import { usePathname } from "next/navigation";

const MORE_LINKS: { href: string; label: string }[] = [
  { href: "/research", label: "Research agent" },
  { href: "/glossary", label: "Glossary" },
  { href: "/methodology", label: "Methodology" },
];

/**
 * Phone and tablet navigation: a menu button (hidden from `lg` up, where the inline
 * nav takes over) that drops a panel under the sticky header. Closes on Escape,
 * on navigation, and when a link is chosen.
 */
export default function MobileNav({ primaryLinks, moreLinks = MORE_LINKS, disabled = false }: { primaryLinks: { href: string; label: string }[]; moreLinks?: typeof MORE_LINKS; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const links = [...primaryLinks, ...moreLinks];

  useEffect(() => {
    if (pathname !== previousPath.current || disabled || !links.length) setOpen(false);
    previousPath.current = pathname;
  }, [pathname, disabled, links.length]);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    const trigger = triggerRef.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64rem)");
    let focusedHref: string | undefined;
    const closeOnDesktop = () => {
      if (!desktop.matches) return;
      focusedHref = dialog.querySelector<HTMLAnchorElement>("a:focus")?.href;
      setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = overflow;
      dialog.close();
      if (desktop.matches) {
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("#primary-nav a"));
        const next = links.find(link => link.href === focusedHref)
          ?? links.find(link => link.hasAttribute("aria-current")) ?? links[0];
        next?.focus({ preventScroll: true });
      } else {
        trigger?.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (!links.length) return <a data-menu-empty href="/catalog" className="lg:hidden">Browse catalog</a>;
  return (
    <div className="lg:hidden">
      <noscript>
        <style>{".mobile-menu-trigger { display: none; }"}</style>
        <details>
          <summary>Menu</summary>
          <nav aria-label="Site" className="absolute inset-x-0 top-full bg-surface p-4">
            {links.map(link => <a className="block py-2" key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
        </details>
      </noscript>
      <button
        ref={triggerRef}
        disabled={disabled}
        aria-haspopup="dialog"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="mobile-menu-trigger flex size-10 items-center justify-center rounded-full border border-ink/12 bg-panel/40 text-ink/70 transition-colors hover:border-ink/25 hover:text-ink"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          aria-hidden
        >
          {open ? <path d="M6 6 18 18M18 6 6 18" /> : <path d="M4 7H20M4 12H20M4 17H20" />}
        </svg>
      </button>
      {open && (
        <dialog ref={dialogRef} id="mobile-nav" aria-label="Site menu"
          className="fixed inset-x-0 top-0 m-0 max-h-dvh w-full max-w-none overflow-y-auto bg-surface text-ink backdrop:bg-black/40"
          onCancel={() => setOpen(false)}
          onKeyDown={event => {
            if (event.key !== "Tab") return;
            const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
            const first = items[0], last = items[items.length - 1];
            if (document.activeElement === (event.shiftKey ? first : last)) {
              event.preventDefault();
              (event.shiftKey ? last : first).focus();
            }
          }}>
          <button type="button" className="mx-6 mt-3 min-h-11" onClick={() => setOpen(false)}>Close menu</button>
          <nav
          aria-label="Site"
          className="border-b border-ink/10 bg-surface shadow-lg shadow-ink/15"
        >
          <ul className="mx-auto max-w-6xl px-6 py-3">
            {links.map((l) => (
              <li key={l.href} className="border-b border-ink/[0.06] last:border-b-0">
                <SectionNavLink
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 text-base text-ink/85 [&[aria-current]]:font-semibold [&[aria-current]]:text-accent"
                >
                  {l.label}
                  <span aria-hidden className="text-ink/30">
                    →
                  </span>
                </SectionNavLink>
              </li>
            ))}
          </ul>
          </nav>
        </dialog>
      )}
    </div>
  );
}

MobileNav.states = controlStates(".mobile-menu-trigger", "[data-menu-empty]");
