import Link from "next/link";
import Hero from "@/components/home/Hero";
import Metrics from "@/components/home/Metrics";
import Section from "@/components/ui/Section";
import PaymentFlow from "@/components/viz/PaymentFlow";
import Transaction from "@/components/viz/Transaction";
import Pipeline from "@/components/viz/Pipeline";
import ExperienceList from "@/components/home/ExperienceList";
import StackGrid from "@/components/home/StackGrid";
import ProjectCards from "@/components/home/ProjectCards";
import Cta from "@/components/home/Cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Section index="04" label="Experience" title="Where I've shipped.">
        <ExperienceList />
      </Section>
      <Metrics />
      <Section
        index="01"
        label="Payments"
        title="Payment flows, end to end."
        intro="On the insurance broker portal I built PayU and Fibe payments with popup checkout and dynamic payment links that brokers share with remote customers. This is how one request travels through the system."
      >
        <PaymentFlow />
        <p className="mt-4 font-mono text-[11px] text-muted">Illustrative sequence, simplified from the production flow.</p>
      </Section>
      <div className="border-y border-line bg-surface/60">
        <Section
          index="02"
          label="Data integrity"
          title="Every write is all or nothing."
          intro="Financial and policy data can't be half-saved. Related writes run inside one PostgreSQL transaction. Run it below, then switch on a failure to watch it roll back."
        >
          <Transaction />
        </Section>
      </div>
      <Section
        index="03"
        label="Process"
        title="How I take a feature from idea to production."
        intro="A repeatable delivery process, the same one behind the broker portal, the QuickBooks integration and the gRPC services. Click a stage for detail."
      >
        <Pipeline />
      </Section>
      <Section index="05" label="Stack" title="Tools I use in production.">
        <StackGrid limit={18} />
        <div className="mt-6">
          <Link href="/skills" className="link-underline text-sm font-medium">See the full stack →</Link>
        </div>
      </Section>
      <Section index="06" label="Projects" title="Selected projects.">
        <ProjectCards />
      </Section>
      <Cta />
    </>
  );
}
