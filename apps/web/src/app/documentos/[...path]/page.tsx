import { notFound } from "next/navigation";
import {
  listAllDocumentPaths,
  listModuleSummaries,
  loadDocument,
  validatePathSegments,
} from "@/lib/modulos";
import { DocShell } from "@/components/docs/DocShell";

function normalizePathParam(path: string[] | string | undefined): string[] {
  if (path == null) return [];
  if (Array.isArray(path)) return path;
  return [path];
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const paths = await listAllDocumentPaths();
  return paths.map((pathSegments) => ({ path: pathSegments }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const resolved = await params;
  const segments = normalizePathParam(resolved.path);
  if (!validatePathSegments(segments)) {
    return { title: "Não encontrado" };
  }
  const mod = await loadDocument(segments);
  if (!mod) return { title: "Não encontrado" };
  return { title: mod.title };
}

export default async function DocumentoPage({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const resolved = await params;
  const segments = normalizePathParam(resolved.path);
  if (!validatePathSegments(segments)) notFound();

  const mod = await loadDocument(segments);
  if (!mod) notFound();

  const allModules = await listModuleSummaries();

  return <DocShell module={mod} allModules={allModules} />;
}
