import ImageCard from "./ImageCard";

export default function GalleryGrid({ images }) {
  if (images.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-lg">No images found.</p>
        <p className="text-sm mt-1">Try a different search or category.</p>
      </div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-6 [column-fill:_balance]">
      {images.map((image, idx) => (
        <div
          key={image.id}
          className="break-inside-avoid mb-4 sm:mb-6 opacity-0 animate-reveal-fast"
          style={{ animationDelay: `${(idx % 24) * 0.04}s` }}
        >
          <ImageCard image={image} />
        </div>
      ))}
    </div>
  );
}
