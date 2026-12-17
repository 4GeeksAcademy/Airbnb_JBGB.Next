import Image from "next/image";

interface PhotoGalleryProps {
  images: string[];
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
}

const PhotoGallery = ({
  images,
  activeIndex,
  onPrevious,
  onNext,
}: PhotoGalleryProps) => {
  return (
    <div className="relative h-64 w-full overflow-hidden md:h-96">
      <Image
        src={images[activeIndex]}
        alt={`Fotografía ${activeIndex + 1} de ${images.length}`}
        width={800}
        height={400}
        className="h-full w-full object-cover"
        priority
      />

      <button
        onClick={onPrevious}
        disabled={activeIndex === 0}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md transition-colors hover:bg-white disabled:opacity-40"
        aria-label="Anterior"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-800"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={onNext}
        disabled={activeIndex === images.length - 1}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md transition-colors hover:bg-white disabled:opacity-40"
        aria-label="Siguiente"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-800"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
        {activeIndex + 1} / {images.length}
      </div>
    </div>
  );
};

export default PhotoGallery;
