import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import { defaultSchema } from "hast-util-sanitize";
import { remarkWikiLinks } from "./remark-wiki-links";
import { rehypeLocalImages } from "./rehype-local-images";
import { extractDocOutline } from "./structure";

const sanitizeSchema = {
  ...defaultSchema,
  clobberPrefix: "",
};

export type MarkdownToHtmlOptions = {
  wikiResolve?: (pageTarget: string) => string;
  mdAbsolutePath?: string;
  assetsDir?: string | null;
};

export async function markdownToHtml(
  markdown: string,
  options: MarkdownToHtmlOptions = {},
): Promise<string> {
  const wikiResolve = options.wikiResolve ?? (() => "#");
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(() => remarkWikiLinks(wikiResolve))
    .use(remarkRehype);

  if (options.mdAbsolutePath && options.assetsDir) {
    processor.use(rehypeLocalImages, {
      mdPath: options.mdAbsolutePath,
      assetsRoot: options.assetsDir,
    });
  }

  const file = await processor
    .use(rehypeSlug)
    .use(rehypeSanitize, sanitizeSchema)
    .use(rehypeStringify)
    .process(markdown);

  return String(file);
}

export { extractDocOutline };
