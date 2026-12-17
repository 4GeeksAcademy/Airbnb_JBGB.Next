import type { Amenity } from "@/types";

interface AmenityFilterProps {
  amenities: Amenity[];
  selectedAmenities: string[];
  onToggle: (amenityId: string) => void;
}

const AmenityFilter = ({
  amenities,
  selectedAmenities,
  onToggle,
}: AmenityFilterProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 pb-3 pt-1 scrollbar-hide">
      {amenities.map((amenity) => {
        const isActive = selectedAmenities.includes(amenity.id);
        return (
          <button
            key={amenity.id}
            onClick={() => onToggle(amenity.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${
              isActive
                ? "border-black bg-black text-white"
                : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
            }`}
          >
            <span>{amenity.icon}</span>
            <span className="whitespace-nowrap">{amenity.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default AmenityFilter;
