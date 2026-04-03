import { notFound } from "next/navigation";
import {
  isValidSlug,
  listModuleSlugs,
  loadModule,
} from "@/lib/modulos";
import { DocShell } from "@/components/docs/DocShell";

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await listModuleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = await loadModule(slug);
  if (!mod) return { title: "Não encontrado" };
  return { title: mod.title };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const key = slug.toLowerCase();
  if (!isValidSlug(key)) notFound();

  const mod = await loadModule(key);
  if (!mod) notFound();

  return <DocShell module={mod} />;
}
