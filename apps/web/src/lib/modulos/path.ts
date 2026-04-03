import path from "node:path";

/** Raiz do repositório (pasta `docs`), assumindo `process.cwd()` = `apps/web`. */
export function getRepoRoot() {
  return path.resolve(process.cwd(), "..", "..");
}

export function getModulosDir() {
  return path.join(getRepoRoot(), "modulos");
}
