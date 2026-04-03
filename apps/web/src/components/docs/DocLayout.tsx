"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ModuleMeta, TocEntry } from "@/lib/modulos/types";
import {
  buildDocFolderTree,
  type DocFolderTree,
  type DocSidebarSortMode,
} from "./doc-tree";
import { ChatPlaceholder } from "./ChatPlaceholder";

export type SortMode = DocSidebarSortMode;

export type DocLayoutProps = {
  allModules: ModuleMeta[];
  activePathKey: string | null;
  documentHref: string | null;
  title: string | null;
  tags: string[];
  html: string | null;
  toc: TocEntry[];
};

function tocPaddingClass(depth: 1 | 2 | 3) {
  if (depth === 1) return "pl-2";
  if (depth === 2) return "pl-4";
  return "pl-6";
}

function tocTextClass(depth: 1 | 2 | 3) {
  if (depth === 1) return "text-[13px] font-semibold";
  if (depth === 2) return "text-[12px] font-medium";
  return "text-[12px]";
}

const SORT_LABELS: Record<SortMode, string> = {
  "path-asc": "Caminho (A–Z)",
  "path-desc": "Caminho (Z–A)",
  "title-asc": "Título (A–Z)",
  "title-desc": "Título (Z–A)",
};

function norm(s: string) {
  return s.normalize("NFC");
}

function routeKeyFromPathname(pathname: string): string | null {
  const p = pathname.replace(/\/$/, "");
  if (!p.startsWith("/documentos/")) return null;
  const rest = p.slice("/documentos/".length);
  const key = rest
    .split("/")
    .map((seg) => {
      try {
        return decodeURIComponent(seg);
      } catch {
        return seg;
      }
    })
    .join("/");
  return norm(key);
}

function DocNavLink({
  m,
  active,
  navBase,
}: {
  m: ModuleMeta;
  active: boolean;
  navBase: string;
}) {
  return (
    <Link
      prefetch={false}
      href={m.href}
      className={`${navBase} px-2 text-[13px] ${
        active
          ? "bg-[var(--color-surface-muted)] font-semibold text-[var(--color-text-primary)]"
          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)]"
      }`}
    >
      <span className="line-clamp-2">{m.title}</span>
      <span className="mt-0.5 block truncate text-[10px] text-[var(--color-text-tertiary)]">
        {m.pathKey}
      </span>
    </Link>
  );
}

function SidebarFolderBranch({
  node,
  depth,
  isModuleActive,
  navBase,
}: {
  node: DocFolderTree;
  depth: number;
  isModuleActive: (m: ModuleMeta) => boolean;
  navBase: string;
}) {
  const showRootLabel = depth === 0 && node.files.length > 0;
  const indent = depth > 0;

  return (
    <div className={indent ? "mt-1 border-l border-[var(--color-border)] pl-2" : ""}>
      {node.name ? (
        <p className="mb-1.5 mt-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-tertiary)]">
          {node.name}
        </p>
      ) : null}
      {showRootLabel ? (
        <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-[var(--color-text-tertiary)]">
          Raiz de Documentos
        </p>
      ) : null}
      {node.folders.length > 0 ? (
        <div className="space-y-1">
          {node.folders.map((sub) => (
            <SidebarFolderBranch
              key={sub.pathPrefix}
              node={sub}
              depth={depth + 1}
              isModuleActive={isModuleActive}
              navBase={navBase}
            />
          ))}
        </div>
      ) : null}
      {node.files.length > 0 ? (
        <ul className="mt-1 space-y-0.5">
          {node.files.map((m) => (
            <li key={m.pathKey}>
              <DocNavLink m={m} active={isModuleActive(m)} navBase={navBase} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function DocLayout({
  allModules,
  activePathKey,
  documentHref,
  title,
  tags,
  html,
  toc,
}: DocLayoutProps) {
  const pathname = usePathname();
  const articleRef = useRef<HTMLDivElement>(null);
  const [sortMode, setSortMode] = useState<SortMode>("path-asc");
  const firstId = toc[0]?.id ?? "";
  const [activeId, setActiveId] = useState(firstId);

  const routePathKey = useMemo(
    () => routeKeyFromPathname(pathname),
    [pathname],
  );

  const isModuleActive = useCallback(
    (m: ModuleMeta) => {
      const k = norm(m.pathKey);
      if (activePathKey && k === norm(activePathKey)) return true;
      if (routePathKey && k === norm(routePathKey)) return true;
      return false;
    },
    [activePathKey, routePathKey],
  );

  const tree = useMemo(
    () => buildDocFolderTree(allModules, sortMode),
    [allModules, sortMode],
  );

  useEffect(() => {
    const h = decodeURIComponent(window.location.hash.slice(1));
    if (h && toc.some((t) => t.id === h)) {
      setActiveId(h);
    }
  }, [toc]);

  useEffect(() => {
    setActiveId(toc[0]?.id ?? "");
  }, [activePathKey, toc]);

  useEffect(() => {
    const root = articleRef.current;
    if (!root || !documentHref || toc.length === 0) return;

    const headings = toc
      .map((t) => root.querySelector(`#${CSS.escape(t.id)}`))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.target.getBoundingClientRect().top -
              b.target.getBoundingClientRect().top,
          );
        const pick =
          visible[0] ??
          [...entries].sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        const id = pick?.target.id;
        if (id) setActiveId(id);
      },
      { rootMargin: "-10% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5, 1] },
    );

    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc, html, documentHref]);

  const scrollToId = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      const base = documentHref ?? window.location.pathname;
      window.history.replaceState(
        null,
        "",
        `${base}#${encodeURIComponent(id)}`,
      );
      setActiveId(id);
    },
    [documentHref],
  );

  const navBase =
    "block w-full rounded-md py-1.5 text-left leading-snug transition-colors";

  const showDoc = Boolean(html && documentHref);

  return (
    <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(220px,280px)_minmax(0,1fr)_minmax(200px,300px)] gap-8 px-6 py-10">
      <nav
        className="sticky top-8 flex max-h-[calc(100vh-4rem)] flex-col gap-2 border-r border-[var(--color-border)] pr-4"
        aria-label="Documentos"
      >
        <p className="shrink-0 text-[11px] font-medium uppercase tracking-wide text-[var(--color-text-tertiary)]">
          Documentos
        </p>
        <label className="flex shrink-0 flex-col gap-1">
          <span className="text-[10px] uppercase tracking-wide text-[var(--color-text-tertiary)]">
            Ordenar
          </span>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5 text-[12px] text-[var(--color-text-primary)]"
          >
            {(Object.keys(SORT_LABELS) as SortMode[]).map((k) => (
              <option key={k} value={k}>
                {SORT_LABELS[k]}
              </option>
            ))}
          </select>
        </label>
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <SidebarFolderBranch
            node={tree}
            depth={0}
            isModuleActive={isModuleActive}
            navBase={navBase}
          />
        </div>
      </nav>

      <div className="min-w-0">
        {showDoc ? (
          <>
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
              dangerouslySetInnerHTML={{ __html: html! }}
            />
          </>
        ) : (
          <ChatPlaceholder />
        )}
      </div>

      <aside
        className="sticky top-8 max-h-[calc(100vh-4rem)] space-y-0.5 overflow-y-auto border-l border-[var(--color-border)] pl-4"
        aria-label="Índice do documento"
      >
        <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-[var(--color-text-tertiary)]">
          Neste documento
        </p>
        {!showDoc ? (
          <p className="text-[12px] text-[var(--color-text-tertiary)]">
            Abra um documento na lista ao lado para ver o índice de seções
            (H1–H3).
          </p>
        ) : toc.length ? (
          toc.map((item, idx) => (
            <Link
              key={`${idx}-${item.id}`}
              prefetch={false}
              href={`${documentHref}#${encodeURIComponent(item.id)}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(item.id);
              }}
              className={`${navBase} ${tocPaddingClass(item.depth)} ${tocTextClass(item.depth)} ${
                activeId === item.id
                  ? "bg-[var(--color-surface-muted)] text-[var(--color-text-primary)]"
                  : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              {item.text}
            </Link>
          ))
        ) : (
          <p className="text-[12px] text-[var(--color-text-tertiary)]">
            Sem títulos (H1–H3) neste documento.
          </p>
        )}
      </aside>
    </div>
  );
}
