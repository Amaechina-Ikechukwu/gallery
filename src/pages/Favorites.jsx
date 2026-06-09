import { useFavorites } from "../context/FavoritesContext";
import GalleryGrid from "../components/GalleryGrid";
import { FaHeartBroken } from "react-icons/fa";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center bg-fixed select-none font-sans"
      style={{
        backgroundImage: "url('https://picsum.photos/id/1025/1920/1080')",
      }}
    >
      {/* Dark overlay (rgba) */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Main Content Wrapper */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-28 pb-16 text-white text-center">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-2 font-serif">
              My Favorites
            </h1>
            <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto leading-relaxed">
              Images you've saved for quick access.
            </p>
          </div>

          {/* Grid or Empty State */}
          {favorites.length === 0 ? (
            <div className="bg-gradient-to-b from-white/[0.04] to-white/[0.00] backdrop-blur-[4px] border border-white/[0.07] p-8 sm:p-12 rounded-lg max-w-md mx-auto text-center shadow-2xl mt-16">
              <FaHeartBroken className="mx-auto text-4xl sm:text-5xl text-white/40 mb-4 animate-pulse" />
              <h2 className="text-xl sm:text-2xl font-bold mb-2">
                No favorites yet
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Browse the gallery and click the heart icon on any image to save
                it here.
              </p>
            </div>
          ) : (
            <GalleryGrid images={favorites} />
          )}
        </div>
      </div>
    </div>
  );
}
