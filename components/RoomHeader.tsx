interface RoomHeaderProps {
  title: string;
  rating: number;
  reviewCount: number;
  location: string;
}

const RoomHeader = ({ title, rating, reviewCount, location }: RoomHeaderProps) => {
  return (
    <div className="px-4 pb-2 pt-4">
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <div className="flex items-center gap-1">
          <span className="text-amber-400">★</span>
          <span className="font-semibold text-gray-800">{rating}</span>
        </div>
        <span className="text-gray-400">·</span>
        <button className="font-medium text-gray-600 underline hover:text-gray-900">
          {reviewCount} reseñas
        </button>
        <span className="text-gray-400">·</span>
        <span className="text-gray-500">{location}</span>
      </div>
    </div>
  );
};

export default RoomHeader;
