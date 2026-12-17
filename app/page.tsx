"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Property, Experience } from "@/types";
import { mockCategories, mockExperiences, mockProperties } from "@/data/mockData";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import PropertySection from "@/components/PropertySection";
import BottomNavigation from "@/components/BottomNavigation";

const LoadingView = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
    <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
    <p className="text-sm text-gray-500">Cargando alojamientos...</p>
  </div>
);

const EmptyState = ({ query }: { query: string }) => (
  <p className="px-4 py-8 text-center text-sm text-gray-500">
    No se encontraron resultados para &quot;{query}&quot;
  </p>
);

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [properties, setProperties] = useState<Property[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProperties(mockProperties);
      setExperiences(mockExperiences);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const q = searchQuery.toLowerCase();
  const filteredProperties = properties.filter(
    (p) =>
      (p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)) &&
      (activeCategory === "all" || activeCategory === "lodging" || activeCategory === "experiences")
  );

  const showEx = activeCategory === "all" || activeCategory === "experiences";
  const showProp = activeCategory === "all" || activeCategory === "lodging";

  if (isLoading) return <LoadingView />;

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      <CategoryFilter categories={mockCategories} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      {searchQuery && filteredProperties.length === 0 && <EmptyState query={searchQuery} />}

      {showEx && <PropertySection title="Experiencias destacadas" items={experiences} variant="experience" />}
      {showProp && <PropertySection title="Alojamientos destacados" items={searchQuery ? filteredProperties : properties} variant="property" />}

      <div className="px-4 pb-6 text-center">
        <Link href="/catalog" className="inline-block rounded-full border border-gray-300 px-6 py-2 text-sm font-medium text-gray-800 transition-colors hover:border-gray-900 hover:text-gray-900">
          Ver catálogo completo
        </Link>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Home;
