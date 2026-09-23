"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { locales, localeMeta, switchLocaleHref, type Locale } from "@/lib/i18n";
import Icon from "./Icon";

/**
 * EN / RU / AR switcher. Keeps the visitor on the same page: `/projects/x`
 * becomes `/ru/projects/x`, and the choice is remembered so a later visit to
 * the site root can honour it (see the locale script in app/layout.tsx).
 */
export default function LanguageSwitcher({
  locale,
  label,
  chooseLabel,
}: {
  locale: Locale;
  label: string;
  chooseLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function remember(next: Locale) {
    try {
      localStorage.setItem("locale", next);
    } catch {}
  }

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--pill-bg)] px-2.5 text-[var(--navy)] transition-colors hover:border-[var(--accent)]"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Icon name="globe" size={17} />
        <span className="text-xs font-bold tracking-wide">{localeMeta[locale].short}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={chooseLabel}
          className="absolute end-0 top-11 z-50 min-w-[9.5rem] overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--page)] py-1"
          style={{ boxShadow: "var(--shadow-hover)" }}
        >
          {locales.map((l) => {
            const active = l === locale;
            return (
              <a
                key={l}
                href={switchLocaleHref(pathname, l)}
                hrefLang={localeMeta[l].htmlLang}
                lang={localeMeta[l].htmlLang}
                dir={localeMeta[l].dir}
                role="menuitem"
                onClick={() => remember(l)}
                className={`flex items-center justify-between gap-3 px-3.5 py-2 text-sm transition-colors ${
                  active
                    ? "font-semibold text-[var(--accent-strong)] bg-[var(--header-tint)]"
                    : "text-[var(--ink)] hover:bg-[var(--header-tint)]"
                }`}
              >
                <span>{localeMeta[l].native}</span>
                <span className="text-[10px] font-bold tracking-wider text-[var(--muted)]">
                  {localeMeta[l].short}
                </span>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
