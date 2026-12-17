import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ContactClient from "@/components/ContactClient";

export const metadata = {
  title: "Contact Nova High Interiors Noida | Start a Project",
  description:
    "Start a residential, luxury villa, penthouse, or commercial interior design project in Noida, Greater Noida & Delhi NCR with Nova High Interiors.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start a Project"
        title="Commission"
        italicWord="Your Space"
        description="Whether you are breaking ground on a new residence, restoring a heritage estate, or shaping an executive flagship, we invite you to share your vision."
      />
      <Suspense fallback={<div className="bg-white py-24" />}>
        <ContactClient />
      </Suspense>
    </>
  );
}
