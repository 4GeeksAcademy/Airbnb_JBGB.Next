import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <Link href={`/rooms/${property.id}`} className="group block">
      <div className="shrink-0 overflow-hidden rounded-xl bg-white sm:w-72">
        <div className="relative h-44 w-full bg-slate-100 sm:h-48">
          <Image
            src={property.image}
            alt={property.title}
            width={288}
            height={192}
            className="h-full w-full object-cover"
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-gray-600 transition-colors hover:bg-white"
            aria-label="Añadir a favoritos"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
        <div className="p-3">
          <div className="mb-1 flex items-start justify-between">
            <h3 className="text-sm font-semibold text-gray-900 group-hover:underline">
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-sm">
              <span className="text-amber-400">★</span>
              <span className="font-medium text-gray-800">{property.rating}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500">{property.location}</p>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            {property.pricePerNight} €{" "}
            <span className="font-normal text-gray-500">/ noche</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
