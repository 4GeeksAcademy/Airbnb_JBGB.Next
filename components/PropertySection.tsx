import type { Property, Experience } from "@/types";
import PropertyCard from "./PropertyCard";
import ExperienceCard from "./ExperienceCard";

interface PropertySectionProps {
  title: string;
  items: Property[] | Experience[];
  variant: "experience" | "property";
}

const PropertySection = ({ title, items, variant }: PropertySectionProps) => {
  if (items.length === 0) return null;

  return (
    <section className="px-4 pb-6">
      <h2 className="mb-3 text-lg font-bold text-gray-900">{title}</h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {variant === "experience"
          ? (items as Experience[]).map((item) => (
              <ExperienceCard key={item.id} experience={item} />
            ))
          : (items as Property[]).map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
      </div>
    </section>
  );
};

export default PropertySection;
