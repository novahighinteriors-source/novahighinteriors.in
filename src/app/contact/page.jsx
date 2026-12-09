import PageHeader from "@/components/PageHeader";
import ContactClient from "@/components/ContactClient";

export const metadata = {
  title: "Contact & Start a Project",
  description:
    "Start a project with Nova High Interiors. Submit your residential, luxury villa, or commercial design brief or reach us via WhatsApp and email.",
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
      <ContactClient />
    </>
  );
}
