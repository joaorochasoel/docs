import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import type { Heading, Root } from "mdast";
import { toString } from "mdast-util-to-string";
import Slugger from "github-slugger";
import { visit } from "unist-util-visit";
import type { TocEntry } from "../modulos/types";
import { remarkWikiLinks } from "./remark-wiki-links";

function toMarkdownTree(markdown: string): Root {
  const proc = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(() => remarkWikiLinks(() => "#"));
  const tree = proc.parse(markdown);
  return proc.runSync(tree) as Root;
}

/**
 * H1–H3 em ordem do documento (inclui headings dentro de blocos), com ids
 * compatíveis com `rehype-slug` + `github-slugger`.
 */
export function extractDocOutline(markdown: string): TocEntry[] {
  const tree = toMarkdownTree(markdown);
  const slugger = new Slugger();
  const toc: TocEntry[] = [];

  visit(tree, "heading", (node) => {
    const h = node as Heading;
    if (h.depth < 1 || h.depth > 3) return;
    const text = toString(h).trim();
    if (!text) return;
    const id = slugger.slug(text);
    toc.push({ depth: h.depth as 1 | 2 | 3, id, text });
  });

  return toc;
}
