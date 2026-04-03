import fs from "node:fs/promises";
import path from "node:path";
import { getModulosDir } from "./path";

let documentosDirCache: string | null = null;
let assetsDirResolved: string | null | undefined = undefined;

/** Pasta `Documentos` ou `documentos` dentro de `modulos`. */
export async function getDocumentosDir(): Promise<string> {
  if (documentosDirCache) return documentosDirCache;
  const mod = getModulosDir();
  const entries = await fs.readdir(mod, { withFileTypes: true });
  const d = entries.find(
    (e) => e.isDirectory() && e.name.toLowerCase() === "documentos",
  );
  if (!d) {
    throw new Error(
      'Nenhuma pasta "Documentos" (ou "documentos") encontrada em modulos/',
    );
  }
  documentosDirCache = path.join(mod, d.name);
  return documentosDirCache;
}

/** Pasta `assets` ou `Assets` dentro de `modulos`, se existir. */
export async function getAssetsDir(): Promise<string | null> {
  if (assetsDirResolved !== undefined) return assetsDirResolved;
  const mod = getModulosDir();
  const entries = await fs.readdir(mod, { withFileTypes: true });
  const d = entries.find(
    (e) => e.isDirectory() && e.name.toLowerCase() === "assets",
  );
  assetsDirResolved = d ? path.join(mod, d.name) : null;
  return assetsDirResolved;
}

/** `/documentos` + segmentos (cada um encoding URI). */
export function hrefForDocumentPath(segments: string[]): string {
  return `/documentos/${segments.map(encodeURIComponent).join("/")}`;
}

export function pathKeyFromSegments(segments: string[]): string {
  return segments.join("/");
}

/** Garante que o caminho resolvido permanece dentro de `root`. */
export function assertUnderRoot(resolved: string, root: string): boolean {
  const rel = path.relative(path.normalize(root), path.normalize(resolved));
  return !rel.startsWith(`..${path.sep}`) && rel !== ".." && !path.isAbsolute(rel);
}
