import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ProjectCards from "@/components/home/ProjectCards";
import Cta from "@/components/home/Cta";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader label="Projects" title="Independent projects." intro="Work outside my day job, exploring AI interviewing, workflow automation and real-time systems." />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <ProjectCards />
      </section>
      <Cta />
    </>
  );
}
