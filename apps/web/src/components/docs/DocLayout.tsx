"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { H1Section } from "@/lib/modulos/types";

export type DocLayoutProps = {
  slug: string;
  title: string;
  tags: string[];
  html: string;
  h1Sections: H1Section[];
};

export function DocLayout({
  slug,
  title,
  tags,
  html,
  h1Sections,
}: DocLayoutProps) {
  const articleRef = useRef<HTMLDivElement>(null);
  const firstId = h1Sections[0]?.id ?? "";
  const [activeId, setActiveId] = useState(firstId);

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h && h1Sections.some((s) => s.id === h)) {
      setActiveId(h);
    }
  }, [h1Sections]);

  useEffect(() => {
    const root = articleRef.current;
    if (!root || h1Sections.length === 0) return;

    const headings = h1Sections
      .map((s) => root.querySelector(`h1#${CSS.escape(s.id)}`))
      .filter((el): el is HTMLHeadingElement => el instanceof HTMLHeadingElement);

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.target.getBoundingClientRect().top -
              b.target.getBoundingClientRect().top,
          );
        const top = shown[0] ?? entries.sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (top?.target.id) setActiveId(top.target.id);
      },
      { rootMargin: "-12% 0px -68% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [h1Sections, html, slug]);

  const activeSection = useMemo(
    () => h1Sections.find((s) => s.id === activeId) ?? h1Sections[0],
    [h1Sections, activeId],
  );

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
  }, []);

  return (
    <div className="mx-auto grid w-full max-w-[1400px] grid-cols-[220px_minmax(0,1fr)_200px] gap-10 px-8 py-10">
      <nav
        className="sticky top-8 h-fit space-y-1 border-r border-[var(--color-border)] pr-6"
        aria-label="Seções do módulo"
      >
        <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-[var(--color-text-tertiary)]">
          Nesta página
        </p>
        {h1Sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollToId(s.id)}
            className={`block w-full rounded-md px-2 py-1.5 text-left text-[13px] leading-snug transition-colors ${
              activeId === s.id
                ? "bg-[var(--color-surface-muted)] font-semibold text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {s.text}
          </button>
        ))}
      </nav>

      <div>
        <header className="mb-8">
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">
            {title}
          </h1>
          {tags.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-text-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </header>

        <div
          ref={articleRef}
          className="doc-article"
          // HTML gerado via pipeline sanitized (rehype-sanitize); origem: /modulos
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>

      <aside
        className="sticky top-8 h-fit space-y-1 border-l border-[var(--color-border)] pl-6"
        aria-label="Subseções"
      >
        <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-[var(--color-text-tertiary)]">
          Nesta seção
        </p>
        {activeSection?.h2.length ? (
          activeSection.h2.map((h2) => (
            <Link
              key={h2.id}
              href={`/${slug}#${h2.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(h2.id);
              }}
              className="block rounded-md px-2 py-1.5 text-[12px] leading-snug text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)]"
            >
              {h2.text}
            </Link>
          ))
        ) : (
          <p className="text-[12px] text-[var(--color-text-tertiary)]">
            Sem subtítulos nesta seção.
          </p>
        )}
      </aside>
    </div>
  );
}
