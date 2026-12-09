import PageHeader from "@/components/PageHeader";
import ProjectsClient from "@/components/ProjectsClient";
import FinalCta from "@/components/FinalCta";

export const metadata = {
  title: "Noida Interior Design Projects & Portfolio",
  description:
    "Explore selected residential, luxury villa, penthouse, and commercial interior projects across Sector 15A, Sector 44, Sector 50, Sector 62, Sector 128 & Sector 150 Noida.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected Commissions"
        title="Architectural"
        italicWord="Portfolio"
        description="A curated body of residences, coastal villas, penthouses, executive offices, and private hospitality salons unified by proportion and tactile materiality."
      />
      <ProjectsClient />
      <FinalCta />
    </>
  );
}
