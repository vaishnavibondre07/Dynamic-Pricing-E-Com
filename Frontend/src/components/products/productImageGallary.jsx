import { useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

const ProductImageGallery = ({ images = [], title }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images?.length) {
    return (
      <div className="h-[280px] flex items-center justify-center bg-gray-50 rounded-lg">
        <ImageOff size={32} className="text-gray-300" />
      </div>
    );
  }

  const index = Math.min(selectedIndex, images.length - 1);

  return (
    <div className="min-w-0">
      <div className="relative h-[280px] bg-gray-50 rounded-xl overflow-hidden">
        <img
          src={images[index]?.url}
          alt={title}
          className="w-full h-full object-contain p-3"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={() => setSelectedIndex((index - 1 + images.length) % images.length)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-white rounded-full shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() => setSelectedIndex((index + 1) % images.length)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white rounded-full shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        <span className="absolute bottom-2 right-2 bg-white/90 rounded px-2 py-1 text-xs text-gray-500">
          {index + 1}/{images.length}
        </span>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mt-3">
        {images.map((image, i) => (
          <button
            key={image.public_id || i}
            onClick={() => setSelectedIndex(i)}
            aria-label={`View image ${i + 1}`}
            className={`h-12 w-12 rounded-lg border-2 overflow-hidden ${
              index === i ? "border-blue-500" : "border-gray-100"
            }`}
          >
            <img src={image.url} alt={`${title} ${i + 1}`}
              className="w-full h-full object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductImageGallery;