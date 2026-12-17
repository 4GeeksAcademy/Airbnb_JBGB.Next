import type { Host } from "./host";
import type { Amenity } from "./amenity";

export interface Room {
  id: string;
  title: string;
  images: string[];
  rating: number;
  reviewCount: number;
  location: string;
  host: Host;
  amenities: Amenity[];
  pricePerNight: number;
  maxGuests: number;
  description: string;
}
