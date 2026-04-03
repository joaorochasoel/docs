import fs from "node:fs/promises";
import path from "node:path";
import { assertUnderRoot, getDocumentosDir } from "./paths";

async function walkMarkdown(
  dir: string,
  prefix: string[],
  out: string[][],
): Promise<void> {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  entries.sort((a, b) =>
    a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "pt-BR"),
  );
  for (const e of entries) {
    if (e.name.startsWith(".")) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      await walkMarkdown(full, [...prefix, e.name], out);
    } else if (e.isFile() && e.name.toLowerCase().endsWith(".md")) {
      const stem = e.name.slice(0, -".md".length);
      out.push([...prefix, stem]);
    }
  }
}

/** Todos os `.md` sob Documentos, ordenados pelo caminho completo (pt-BR). */
export async function listAllDocumentPaths(): Promise<string[][]> {
  const root = await getDocumentosDir();
  const out: string[][] = [];
  await walkMarkdown(root, [], out);
  out.sort((a, b) =>
    a.join("/").localeCompare(b.join("/"), "pt-BR", { sensitivity: "base" }),
  );
  return out;
}

export function validatePathSegments(segments: string[]): boolean {
  if (segments.length === 0) return false;
  for (const s of segments) {
    if (!s || s === "." || s === "..") return false;
    if (s.includes("/") || s.includes("\\")) return false;
  }
  return true;
}

/** Resolve segmentos da URL para caminho absoluto do arquivo `.md`. */
export async function resolveMarkdownFile(
  segments: string[],
): Promise<string | null> {
  if (!validatePathSegments(segments)) return null;
  const documentos = await getDocumentosDir();
  const filePath = path.join(documentos, ...segments) + ".md";
  const normalized = path.normalize(filePath);
  if (!assertUnderRoot(normalized, documentos)) return null;
  try {
    const stat = await fs.stat(normalized);
    if (!stat.isFile()) return null;
  } catch {
    return null;
  }
  return normalized;
}
