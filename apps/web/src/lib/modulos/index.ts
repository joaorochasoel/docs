import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { markdownToHtml, extractDocOutline } from "../markdown";
import { getAssetsDir, getDocumentosDir, hrefForDocumentPath } from "./paths";
import { listAllDocumentPaths, resolveMarkdownFile } from "./scan";
import { resolveWikiTargetToHref } from "./wiki-resolve";
import type { ModuleMeta, ParsedModule } from "./types";

export type { ModuleMeta, ParsedModule, TocEntry } from "./types";
export { validatePathSegments, resolveMarkdownFile, listAllDocumentPaths } from "./scan";
export { hrefForDocumentPath } from "./paths";

function normalizeTags(data: Record<string, unknown>): string[] {
  const raw = data.tags ?? data.tag;
  if (raw == null) return [];
  if (Array.isArray(raw)) {
    return raw.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

/** Lista documentos para navegação; ordem padrão = caminho (A–Z, pt-BR). */
export async function listModuleSummaries(): Promise<ModuleMeta[]> {
  const documentos = await getDocumentosDir();
  const paths = await listAllDocumentPaths();
  const out: ModuleMeta[] = [];

  for (const segments of paths) {
    const filePath = path.join(documentos, ...segments) + ".md";
    const raw = await fs.readFile(filePath, "utf8");
    const { data } = matter(raw);
    const dm = data as Record<string, unknown>;
    const stem = segments[segments.length - 1] ?? "";
    const title =
      typeof dm.title === "string" && dm.title.trim()
        ? dm.title.trim()
        : stem;
    const tags = normalizeTags(dm);
    const pathKey = segments.join("/");
    out.push({
      pathSegments: segments,
      pathKey,
      href: hrefForDocumentPath(segments),
      title,
      tags,
    });
  }

  return out;
}

export async function loadDocument(
  segments: string[],
): Promise<ParsedModule | null> {
  const abs = await resolveMarkdownFile(segments);
  if (!abs) return null;

  const documentos = await getDocumentosDir();
  const assetsDir = await getAssetsDir();

  const rel = path.relative(documentos, abs);
  const pathSegments = rel.split(path.sep).map((s) =>
    s.toLowerCase().endsWith(".md") ? s.slice(0, -3) : s,
  );
  const pathKey = pathSegments.join("/");

  const allPaths = await listAllDocumentPaths();
  const existingPathKeys = new Set(allPaths.map((p) => p.join("/")));

  const raw = await fs.readFile(abs, "utf8");
  const { data, content } = matter(raw);
  const dm = data as Record<string, unknown>;
  const stem = pathSegments[pathSegments.length - 1] ?? "";
  const title =
    typeof dm.title === "string" && dm.title.trim()
      ? dm.title.trim()
      : stem;
  const tags = normalizeTags(dm);

  const wikiResolve = (page: string) =>
    resolveWikiTargetToHref(page, documentos, pathSegments, existingPathKeys);

  const html = await markdownToHtml(content, {
    wikiResolve,
    mdAbsolutePath: abs,
    assetsDir,
  });
  const toc = extractDocOutline(content);

  return {
    pathSegments,
    pathKey,
    href: hrefForDocumentPath(pathSegments),
    title,
    tags,
    bodyMarkdown: content,
    html,
    toc,
  };
}
