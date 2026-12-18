import fs from "fs";
import path from "path";
import PageHeader from "@/components/PageHeader";
import GalleryClient from "@/components/GalleryClient";
import FinalCta from "@/components/FinalCta";
import { DESIGN_CATEGORIES } from "@/data/studioData";

export const metadata = {
  title:
    "Interior Design Gallery | Kitchens, Wardrobes, Bedrooms & Living Spaces in Noida",
  description:
    "Explore Nova High Interiors' curated gallery of real interior photography in Noida—covering modular kitchens, wardrobes, bed back walls, false ceilings, balconies, dining tables, doors, main gates, and bespoke sofa suites.",
  alternates: { canonical: "/gallery" },
};

const FOLDER_NAME_BY_ID = {
  "balcony-design": "Balcony Design",
  "bed-back-wall": "Bed Back Wall",
  "crockery-unit-design": "Crockery Unit Design",
  "dining-table-design": "dining table design",
  "door-design": "Door Design",
  "dressing-table": "dressing table",
  "false-ceiling": "False Celling",
  kitchen: "Kitchen",
  "main-gate-security-gate": "main gate  security gate",
  "sofa-set-design": "sofa set design",
  "wardrobe-closet-design": "wardrobe closet design",
};

// Exclude mismatched/warehouse or low-resolution thumbnails from the gallery
const EXCLUDED_IMAGES = new Set([
  "/images/dining table design/b309a1487c70edabd03dd0d6a2b21076.jpg",
  "/images/False Celling/a7748152d60bd22e0d9f01c74bb4b3f8.jpg",
  "/images/Bed Back Wall/04245a656bb1ee0b1efaed89a77ad1d8.jpg",
]);

function loadGalleryCategories() {
  const imagesRoot = path.join(process.cwd(), "public", "images");

  return DESIGN_CATEGORIES.map((category) => {
    const folderName = FOLDER_NAME_BY_ID[category.id];
    const folderPath = folderName ? path.join(imagesRoot, folderName) : null;

    let diskImages = [];
    if (folderPath && fs.existsSync(folderPath)) {
      diskImages = fs
        .readdirSync(folderPath)
        .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
        .sort()
        .map((file) => `/images/${folderName}/${file}`);
    }

    // Preserve curated ordering first, then include remaining photos from the folder
    const merged = Array.from(
      new Set([...category.images, ...diskImages])
    ).filter((src) => !EXCLUDED_IMAGES.has(src));

    // Include the neoclassical parlor photo neatly inside Sofa Set Design
    if (category.id === "sofa-set-design") {
      merged.splice(
        1,
        0,
        "/images/Bed Back Wall/04245a656bb1ee0b1efaed89a77ad1d8.jpg"
      );
    }

    return {
      ...category,
      images: merged,
    };
  });
}

export default async function GalleryPage({ searchParams }) {
  const sp = await searchParams;
  const initialCategory =
    typeof sp?.category === "string" ? sp.category : "all";
  const galleryCategories = loadGalleryCategories();

  return (
    <>
      <PageHeader
        eyebrow="Studio Visual Archive"
        title="Design"
        italicWord="Gallery"
        description="Explore finished residential and bespoke millwork across eleven signature disciplines—modular kitchens, fluted wardrobes, balconies, ceilings, doors, dining suites, and sculptural seating."
        backgroundImage="/images/Balcony Design/bl19-1721374901-yKveZ.jpg"
        backgroundAlt="Luxury timber-decked balcony and residential interior backdrop by Nova High Interiors"
      />
      <GalleryClient
        categories={galleryCategories}
        initialCategory={initialCategory}
      />
      <FinalCta />
    </>
  );
}
