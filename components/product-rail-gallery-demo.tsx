"use client";

import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

export const RAIL_DEMO_ITEMS: RailGarment[] = [
  {
    id: "ivory-silver-zari",
    name: "Ivory Saree with Silver Zari Border",
    color: "#D6D0C4",
    description: "An elegant ivory drape finished with a detailed silver and gold-toned border.",
    image: "/products/ivory-silver-zari-saree.png",
  },
  {
    id: "sage-embroidered",
    name: "Sage Green Embroidered Saree",
    color: "#718A7D",
    description: "A soft sage green saree with sparkling floral embroidery along the drape.",
    image: "/products/sage-embroidered-saree.png",
  },
  {
    id: "black-gold-floral",
    name: "Black Saree with Gold Floral Border",
    color: "#171719",
    description: "A striking black saree detailed with gold floral motifs and a patterned border.",
    image: "/products/black-gold-floral-saree.png",
  },
  {
    id: "navy-floral-zari",
    name: "Navy Saree with Floral Zari Work",
    color: "#323047",
    description: "A deep navy drape with delicate floral work and an ornate woven border.",
    image: "/products/navy-floral-zari-saree.png",
  },
  {
    id: "peacock-print",
    name: "Peacock Print Saree",
    color: "#A7A47C",
    description: "A statement saree featuring a colorful peacock and floral print.",
    image: "/products/peacock-print-saree.png",
  },
  {
    id: "blue-gold-checked",
    name: "Blue and Gold Checked Saree",
    color: "#234E82",
    description: "A vivid blue and gold check pattern paired with a rich red and gold border.",
    image: "/products/blue-gold-checked-saree.png",
  },
  {
    id: "lavender-embroidered",
    name: "Lavender Embroidered Saree",
    color: "#B6A1C4",
    description: "A graceful lavender saree with fine embroidery and a detailed border.",
    image: "/products/lavender-embroidered-saree.png",
  },
];

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <div data-rail-demo className="flex min-h-svh w-full items-center justify-center bg-background text-foreground">
      <ClothingRailHero
        items={RAIL_DEMO_ITEMS}
        hanger="none"
        eyebrow="Nafisa Boutique · Saree collection"
        heading="Sarees for celebrations and special moments."
        caption="Discover embroidered, patterned, and traditional border sarees from Nafisa Boutique."
        autoplay={autoplay}
        action={
          <button type="button" className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none">
            Shop sarees
          </button>
        }
      />
    </div>
  );
}
