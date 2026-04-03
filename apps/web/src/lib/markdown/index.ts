import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import { defaultSchema } from "hast-util-sanitize";
import { remarkWikiLinks } from "./remark-wiki-links";
import { extractDocStructure } from "./structure";

/** Conteúdo vem só de /modulos (confiável); prefixo vazio alinhas ids ao TOC (`rehype-slug` + `github-slugger`). */
const sanitizeSchema = {
  ...defaultSchema,
  clobberPrefix: "",
};

export async function markdownToHtml(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkWikiLinks)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeSanitize, sanitizeSchema)
    .use(rehypeStringify)
    .process(markdown);

  return String(file);
}

export { extractDocStructure };
