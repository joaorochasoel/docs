import type { ModuleMeta } from "@/lib/modulos/types";

export type DocSidebarSortMode =
  | "path-asc"
  | "path-desc"
  | "title-asc"
  | "title-desc";

export type DocFolderTree = {
  /** Nome da pasta (vazio só no nó raiz sintético). */
  name: string;
  /** `pathSegments` das pastas até aqui, para key estável. */
  pathPrefix: string;
  files: ModuleMeta[];
  folders: DocFolderTree[];
};

function sortFiles(files: ModuleMeta[], sortMode: DocSidebarSortMode) {
  const cmpPath = (a: ModuleMeta, b: ModuleMeta) =>
    a.pathKey.localeCompare(b.pathKey, "pt-BR", { sensitivity: "base" });
  const cmpTitle = (a: ModuleMeta, b: ModuleMeta) =>
    a.title.localeCompare(b.title, "pt-BR", { sensitivity: "base" });
  switch (sortMode) {
    case "path-desc":
      files.sort((a, b) => cmpPath(b, a));
      break;
    case "title-asc":
      files.sort(cmpTitle);
      break;
    case "title-desc":
      files.sort((a, b) => cmpTitle(b, a));
      break;
    case "path-asc":
    default:
      files.sort(cmpPath);
  }
}

function findOrCreateFolder(
  parent: DocFolderTree,
  segment: string,
): DocFolderTree {
  let child = parent.folders.find((f) => f.name === segment);
  if (!child) {
    const pathPrefix = parent.pathPrefix
      ? `${parent.pathPrefix}/${segment}`
      : segment;
    child = { name: segment, pathPrefix, files: [], folders: [] };
    parent.folders.push(child);
  }
  return child;
}

function sortTreeRecursive(node: DocFolderTree, sortMode: DocSidebarSortMode) {
  sortFiles(node.files, sortMode);
  node.folders.sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" }),
  );
  for (const f of node.folders) {
    sortTreeRecursive(f, sortMode);
  }
}

/** Agrupa módulos por pastas (segmentos antes do arquivo `.md`). */
export function buildDocFolderTree(
  modules: ModuleMeta[],
  sortMode: DocSidebarSortMode,
): DocFolderTree {
  const root: DocFolderTree = {
    name: "",
    pathPrefix: "",
    files: [],
    folders: [],
  };

  for (const m of modules) {
    const segs = m.pathSegments;
    if (segs.length === 0) continue;
    const dirs = segs.slice(0, -1);
    let cur = root;
    for (const d of dirs) {
      cur = findOrCreateFolder(cur, d);
    }
    cur.files.push(m);
  }

  sortTreeRecursive(root, sortMode);
  return root;
}
