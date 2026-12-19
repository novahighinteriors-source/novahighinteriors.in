import HomeClient from "@/components/HomeClient";

export const metadata = {
  title: "Luxury Interior Designer in Noida | Nova High Interiors",
  description:
    "Spaces designed to be remembered. Nova High Interiors is a Noida-based luxury interior architecture studio crafting residences, villas, penthouses, and turnkey commercial spaces across Noida, Greater Noida & Delhi NCR.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
