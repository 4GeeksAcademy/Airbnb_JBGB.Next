import { Suspense } from "react";
import RoomDetailClient from "./RoomDetailClient";

export const instant = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

const RoomDetailPage = async ({ params }: PageProps) => {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
          <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
          <p className="text-sm text-gray-500">Cargando alojamiento...</p>
        </div>
      }
    >
      <RoomDetailClient id={id} />
    </Suspense>
  );
};

export default RoomDetailPage;
