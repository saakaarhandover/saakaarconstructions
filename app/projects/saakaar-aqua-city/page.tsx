
import type { Metadata } from "next";

import AquaHero from "@/components/aqua-city/AquaHero";
import AquaOverview from "@/components/aqua-city/AquaOverview";
import AquaPlanning from "@/components/aqua-city/AquaPlanning";
import AquaReadyToMove from "@/components/aqua-city/AquaReadyToMove";
import AquaGallery from "@/components/aqua-city/AquaGallery";
import AquaLocation from "@/components/aqua-city/AquaLocation";
import AquaAmenities from "@/components/aqua-city/AquaAmenities";
import AquaFAQ from "@/components/aqua-city/AquaFAQ";
import AquaEnquiry from "@/components/aqua-city/AquaEnquiry";
import AreaOfInterest from "@/components/home/AreaOfInterest";
export const metadata: Metadata = {
  title:
    "Saakaar Aqua City | Ready-to-Move Apartments in Danapur, Patna",
  description:
    "Explore Saakaar Aqua City, a completed residential development in Danapur, Patna. View the project, residential surroundings and lifestyle facilities.",
  alternates: {
    canonical: "/projects/saakaar-aqua-city/",
  },
};

export default function SaakaarAquaCityPage() {
  return (
    <main className="min-h-screen bg-[#111110]">
      <AquaHero />
    
      <AquaPlanning />
      <AquaReadyToMove />
      <AquaGallery />
      <AquaLocation />
      <AquaAmenities />
      <AquaFAQ />
      <AquaEnquiry />
    </main>
  );
}
