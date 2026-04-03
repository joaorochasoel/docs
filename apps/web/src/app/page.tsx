import { listModuleSummaries } from "@/lib/modulos";
import { DocShell } from "@/components/docs/DocShell";

export default async function HomePage() {
  const allModules = await listModuleSummaries();

  return <DocShell allModules={allModules} module={null} />;
}
