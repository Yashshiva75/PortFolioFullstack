import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import StackExplorer from "@/components/pages/StackExplorer";
import Cta from "@/components/home/Cta";

export const metadata: Metadata = { title: "Stack" };

export default function SkillsPage() {
  return (
    <>
      <PageHeader label="Stack" title="The tools behind the work." intro="Every item here has been used in production or in a shipped project. Filter by layer, and select a tool to see where it was used." />
      <StackExplorer />
      <Cta />
    </>
  );
}
