import PageHeader from "@/components/PageHeader";
import ProjectsClient from "@/components/ProjectsClient";
import FinalCta from "@/components/FinalCta";

export const metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore selected residential, luxury villa, penthouse, commercial, and hospitality commissions by Nova High Interiors.",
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
