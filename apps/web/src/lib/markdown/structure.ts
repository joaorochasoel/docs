import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import type { Heading, Root } from "mdast";
import { toString } from "mdast-util-to-string";
import Slugger from "github-slugger";
import type { H1Section, H2Item } from "../modulos/types";
import { remarkWikiLinks } from "./remark-wiki-links";

function toMarkdownTree(markdown: string): Root {
  return unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkWikiLinks)
    .parse(markdown) as Root;
}

/** Extrai H1 e H2 aninhados por seção, com ids compatíveis com `rehype-slug`. */
export function extractDocStructure(markdown: string): H1Section[] {
  const tree = toMarkdownTree(markdown);
  const slugger = new Slugger();
  const sections: H1Section[] = [];
  let current: H1Section | null = null;

  for (const node of tree.children) {
    if (node.type !== "heading") continue;
    const h = node as Heading;
    const text = toString(h).trim();
    if (!text) continue;
    const id = slugger.slug(text);

    if (h.depth === 1) {
      current = { id, text, h2: [] };
      sections.push(current);
    } else if (h.depth === 2 && current) {
      const h2Item: H2Item = { id, text };
      current.h2.push(h2Item);
    }
  }

  return sections;
}
