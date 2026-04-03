import path from "node:path";
import { assertUnderRoot, hrefForDocumentPath } from "./paths";

function stripTrailingMd(s: string): string {
  return s.toLowerCase().endsWith(".md") ? s.slice(0, -3) : s;
}

/**
 * Wikilink resolvido em relação ao diretório do arquivo atual (último segmento = nome sem `.md`).
 * Usa apenas chaves já indexadas (arquivos existentes sob Documentos).
 */
export function resolveWikiTargetToHref(
  targetRaw: string,
  documentosRoot: string,
  currentFileSegments: string[],
  existingPathKeys: Set<string>,
): string {
  const raw = targetRaw.trim().replace(/\\/g, "/");
  if (!raw) return "#";

  const parts = raw.split("/").map((p) => stripTrailingMd(p.trim()));
  if (parts.some((p) => !p || p === "." || p === "..")) return "#";

  const dirSegments = currentFileSegments.slice(0, -1);
  const mdDirAbs = path.join(documentosRoot, ...dirSegments);
  const joined = path.normalize(path.join(mdDirAbs, ...parts));
  if (!assertUnderRoot(joined, documentosRoot)) return "#";

  const mdPath = joined.toLowerCase().endsWith(".md")
    ? joined
    : joined + ".md";
  const rel = path.relative(documentosRoot, mdPath);
  if (rel.startsWith("..") || path.isAbsolute(rel)) return "#";

  const segs = rel.split(path.sep).map((s) =>
    s.toLowerCase().endsWith(".md") ? s.slice(0, -3) : s,
  );
  const key = segs.join("/");
  if (!existingPathKeys.has(key)) return "#";
  return hrefForDocumentPath(segs);
}
