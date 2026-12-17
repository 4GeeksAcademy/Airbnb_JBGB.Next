import type { Amenity } from "@/types";

interface AmenitiesGridProps {
  amenities: Amenity[];
}

const AmenitiesGrid = ({ amenities }: AmenitiesGridProps) => {
  return (
    <div className="px-4 pb-4 pt-4">
      <h2 className="mb-3 text-lg font-semibold text-gray-900">Servicios</h2>
      <div className="grid grid-cols-2 gap-y-3 md:grid-cols-3">
        {amenities.map((amenity) => (
          <div key={amenity.id} className="flex items-center gap-2">
            <span className="text-lg">{amenity.icon}</span>
            <span className="text-sm text-gray-700">{amenity.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesGrid;
