import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/pages/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader label="Contact" title="Let's work together." intro="For roles, projects or a technical conversation. I usually reply within a day." />
      <ContactForm />
    </>
  );
}
