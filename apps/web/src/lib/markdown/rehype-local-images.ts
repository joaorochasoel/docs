import path from "node:path";
import type { Element, Root } from "hast";
import { visit } from "unist-util-visit";
import { assertUnderRoot } from "@/lib/modulos/paths";

const PREFIX = "/modulos-assets";

/**
 * Imagens com caminho relativo ao `.md` → URL sob `/modulos-assets/...`
 * quando o arquivo resolvido cai dentro de `assetsRoot`.
 */
export function rehypeLocalImages(options: {
  mdPath: string;
  assetsRoot: string;
}) {
  const { mdPath, assetsRoot } = options;
  const mdDir = path.dirname(mdPath);

  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "img") return;
      const src = node.properties?.src;
      if (typeof src !== "string" || !src) return;
      if (/^(https?:|\/|data:)/i.test(src)) return;

      const abs = path.normalize(path.join(mdDir, src));
      if (!assertUnderRoot(abs, assetsRoot)) return;

      const rel = path.relative(assetsRoot, abs);
      if (rel.startsWith("..") || path.isAbsolute(rel)) return;

      const urlPath = rel.split(path.sep).map(encodeURIComponent).join("/");
      node.properties.src = `${PREFIX}/${urlPath}`;
    });
  };
}
