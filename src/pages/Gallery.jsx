import { useState, useMemo, useEffect, useRef } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import images from "../data/images";
import GalleryGrid from "../components/GalleryGrid";

const PAGE_SIZE = 24;

export default function Gallery() {
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Filter images by search string only (since category list is removed)
  const filtered = useMemo(() => {
    return images.filter((img) =>
      img.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const paginated = useMemo(() => {
    return filtered.slice(0, visible);
  }, [filtered, visible]);

  const hasMore = visible < filtered.length;

  const sentinelRef = useRef(null);

  // Reset visibility limit when search query changes
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [search]);

  // IntersectionObserver for clean, buttonless Infinite Scrolling
  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible((prev) => prev + PAGE_SIZE);
        }
      },
      { threshold: 0.1 }
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observer.observe(currentSentinel);
    }

    return () => {
      if (currentSentinel) {
        observer.unobserve(currentSentinel);
      }
    };
  }, [hasMore, filtered]);

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center bg-fixed select-none font-sans"
      style={{
        backgroundImage: "url('https://picsum.photos/id/1018/1920/1080')",
      }}
    >
      {/* Higher opacity dark overlay (rgba) */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Main Content Wrapper */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        {/* Floating Animated Glassmorphic Search Container */}
        <div className="fixed bottom-6 right-6 z-50 flex items-center bg-white/[0.06] backdrop-blur-md border border-white/[0.12] rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.35)] p-1.5 transition-all duration-500 ease-out hover:bg-white/[0.09]">
          <input
            type="text"
            placeholder="Search images..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`bg-transparent text-white placeholder-white/50 outline-none transition-all duration-500 ease-out font-sans text-sm ${
              showSearch
                ? "w-60 px-4 opacity-100"
                : "w-0 px-0 opacity-0 pointer-events-none"
            }`}
            autoFocus={showSearch}
          />
          <button
            onClick={() => {
              setShowSearch(!showSearch);
              if (showSearch) setSearch(""); // Clear input when toggled closed
            }}
            className="p-3 bg-white/10 text-white rounded-full hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center"
            aria-label="Search"
          >
            <div className={`transition-transform duration-500 ${showSearch ? "rotate-90 scale-90" : "rotate-0 scale-100"}`}>
              {showSearch ? <FaTimes size={16} /> : <FaSearch size={16} />}
            </div>
          </button>
        </div>

        {/* Immersive Masonry Grid View */}
        <div className="max-w-7xl mx-auto">
          <GalleryGrid images={paginated} />
        </div>

        {/* Infinite Scroll Sentinel Spinner */}
        {hasMore && (
          <div ref={sentinelRef} className="h-16 w-full flex items-center justify-center mt-8">
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}
      </div>
    </div>
  );
}
