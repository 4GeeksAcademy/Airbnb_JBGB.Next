"use client";

import { useState, useEffect } from "react";
import type { Property } from "@/types";
import { mockProperties, mockAmenities } from "@/data/mockData";
import SearchBar from "@/components/SearchBar";
import CatalogHeader from "@/components/CatalogHeader";
import AmenityFilter from "@/components/AmenityFilter";
import SortSelector from "@/components/SortSelector";
import PropertyList from "@/components/PropertyList";
import MapPlaceholder from "@/components/MapPlaceholder";
import BottomNavigation from "@/components/BottomNavigation";

const CatalogPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProperties(mockProperties);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const matchesSearch = (text: string) =>
    text.toLowerCase().includes(searchQuery.toLowerCase());

  const filteredProperties = properties
    .filter(
      (p) =>
        (matchesSearch(p.title) || matchesSearch(p.location)) &&
        (selectedAmenities.length === 0 ||
          selectedAmenities.every((id) => p.amenityIds.includes(id)))
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.pricePerNight - b.pricePerNight
        : b.pricePerNight - a.pricePerNight
    );

  const toggleAmenity = (id: string) =>
    setSelectedAmenities((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      <div className="md:grid md:grid-cols-2 md:gap-6 md:px-4">
        <div>
          <CatalogHeader resultCount={filteredProperties.length} />
          <AmenityFilter amenities={mockAmenities} selectedAmenities={selectedAmenities} onToggle={toggleAmenity} />
          <SortSelector sortOrder={sortOrder} onSortChange={setSortOrder} />
          <PropertyList properties={filteredProperties} isLoading={isLoading} />
        </div>

        <div className="hidden md:block">
          <MapPlaceholder />
        </div>
      </div>

      <div className="md:hidden">
        <MapPlaceholder />
      </div>

      <BottomNavigation />
    </div>
  );
};

export default CatalogPage;
