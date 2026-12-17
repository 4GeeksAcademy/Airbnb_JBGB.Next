"use client";

import { useState, useEffect } from "react";
import type { Room } from "@/types";
import { mockRooms } from "@/data/mockData";
import BackButton from "@/components/BackButton";
import PhotoGallery from "@/components/PhotoGallery";
import RoomHeader from "@/components/RoomHeader";
import HostInfo from "@/components/HostInfo";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import BookingCard from "@/components/BookingCard";
import BottomNavigation from "@/components/BottomNavigation";

interface RoomDetailClientProps { id: string }

const LoadingState = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
    <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
    <p className="text-sm text-gray-500">Cargando alojamiento...</p>
  </div>
);

const RoomDetailClient = ({ id }: RoomDetailClientProps) => {
  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [guestCount, setGuestCount] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockRooms.find((r) => r.id === id) ?? null;
      setRoom(found);
      setActiveImageIndex(0);
      setGuestCount(1);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [id]);

  const handlePrevious = () => setActiveImageIndex((p) => Math.max(0, p - 1));
  const handleNext = () => {
    if (!room) return;
    setActiveImageIndex((p) => Math.min(room.images.length - 1, p + 1));
  };
  const handleGuestChange = (count: number) => {
    if (!room) return;
    setGuestCount(Math.max(1, Math.min(room.maxGuests, count)));
  };
  const handleBook = () => alert(`Reserva simulada para ${guestCount} huésped(es) en ${room?.title}`);

  if (isLoading) return <LoadingState />;
  if (!room) return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <p className="mb-2 text-lg font-semibold text-gray-900">Alojamiento no encontrado</p>
      <p className="text-sm text-gray-500">El alojamiento que buscas no existe o ha sido eliminado.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <div className="relative">
        <BackButton href="/catalog" />
        <PhotoGallery images={room.images} activeIndex={activeImageIndex} onPrevious={handlePrevious} onNext={handleNext} />
      </div>
      <div className="md:mx-auto md:grid md:max-w-5xl md:grid-cols-3 md:gap-6 md:px-4">
        <div className="md:col-span-2">
          <RoomHeader title={room.title} rating={room.rating} reviewCount={room.reviewCount} location={room.location} />
          <HostInfo host={room.host} />
          <AmenitiesGrid amenities={room.amenities} />
        </div>
        <div className="md:col-span-1">
          <BookingCard pricePerNight={room.pricePerNight} guestCount={guestCount} maxGuests={room.maxGuests} onGuestChange={handleGuestChange} onBook={handleBook} />
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

export default RoomDetailClient;
