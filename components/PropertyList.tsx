import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/types";

interface PropertyListProps {
  properties: Property[];
  isLoading: boolean;
}

const PropertyList = ({ properties, isLoading }: PropertyListProps) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-16">
        <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
        <p className="text-sm text-gray-500">Cargando alojamientos...</p>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="px-4 py-16 text-center text-sm text-gray-500">
        No se encontraron alojamientos con los filtros seleccionados.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 px-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};

export default PropertyList;
