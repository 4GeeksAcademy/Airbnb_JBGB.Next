interface BookingCardProps {
  pricePerNight: number;
  guestCount: number;
  maxGuests: number;
  onGuestChange: (count: number) => void;
  onBook: () => void;
}

const BookingCard = ({
  pricePerNight,
  guestCount,
  maxGuests,
  onGuestChange,
  onBook,
}: BookingCardProps) => {
  return (
    <div className="mx-4 mb-6 mt-2 rounded-xl border border-gray-200 p-5 shadow-sm md:sticky md:top-4">
      <p className="mb-4 text-lg">
        <span className="text-xl font-bold text-gray-900">{pricePerNight} €</span>{" "}
        <span className="text-sm text-gray-500">/ noche</span>
      </p>

      <div className="mb-4">
        <label className="mb-1 block text-xs font-semibold text-gray-700">
          Huéspedes
        </label>
        <div className="flex items-center justify-between rounded-lg border border-gray-300 px-4 py-2">
          <button
            onClick={() => onGuestChange(guestCount - 1)}
            disabled={guestCount <= 1}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-400 text-gray-600 transition-colors hover:border-gray-900 disabled:opacity-30"
            aria-label="Reducir huéspedes"
          >
            −
          </button>
          <span className="text-sm font-medium text-gray-900">{guestCount}</span>
          <button
            onClick={() => onGuestChange(guestCount + 1)}
            disabled={guestCount >= maxGuests}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-400 text-gray-600 transition-colors hover:border-gray-900 disabled:opacity-30"
            aria-label="Aumentar huéspedes"
          >
            +
          </button>
        </div>
        <p className="mt-1 text-xs text-gray-400">
          Máximo {maxGuests} {maxGuests === 1 ? "huésped" : "huéspedes"}
        </p>
      </div>

      <button
        onClick={onBook}
        className="w-full rounded-lg bg-black py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
      >
        Reservar
      </button>
    </div>
  );
};

export default BookingCard;
