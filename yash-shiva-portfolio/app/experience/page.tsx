import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ExperienceDetail from "@/components/pages/ExperienceDetail";
import Cta from "@/components/home/Cta";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        label="Experience"
        title="Production systems for insurance and enterprise accounting."
        intro="Three roles, one pattern: own the feature end to end, integrate cleanly with outside systems, and make it fast."
      />
      <ExperienceDetail />
      <Cta />
    </>
  );
}
