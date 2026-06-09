import { useState } from "react";
import { FaHeart, FaRegHeart, FaExpand, FaDownload, FaTimes } from "react-icons/fa";
import { useFavorites } from "../context/FavoritesContext";
import { Dialog, DialogContent, IconButton } from "@mui/material";

export default function ImageCard({ image }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const fav = isFavorite(image.id);

  const handleDownload = async () => {
    try {
      const response = await fetch(image.url);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${image.title}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      const a = document.createElement("a");
      a.href = image.url;
      a.download = `${image.title}.jpg`;
      a.click();
    }
  };

  return (
    <>
      <div
        className="group relative w-full h-full bg-gray-100 rounded-lg overflow-hidden shadow-sm transition-all duration-350 hover:-translate-y-1 hover:shadow-md cursor-pointer select-none"
        onClick={() => setOpen(true)}
      >
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200" />
        )}
        <img
          src={image.url}
          alt={image.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full h-auto block object-cover transition-all duration-500 group-hover:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Bottom-to-top linear gradient overlay for title/category */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pt-20 pb-4 px-4 flex flex-col justify-end pointer-events-none transition-all duration-300">
          <h3 className="font-semibold text-white text-sm sm:text-base tracking-wide truncate">
            {image.title}
          </h3>
          <span className="text-white/60 text-xs mt-0.5 tracking-wider uppercase font-medium">
            {image.category}
          </span>
        </div>

        {/* Top Right glass actions */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(image);
            }}
            className="p-2.5 bg-black/40 backdrop-blur-md text-white rounded-full hover:bg-white hover:text-red-500 transition-all border border-white/10"
            aria-label={fav ? "Remove from favorites" : "Add to favorites"}
          >
            {fav ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          </button>
        </div>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="lg"
        slotProps={{ backdrop: { sx: { backdropFilter: "blur(8px)", bgcolor: "rgba(0,0,0,0.7)" } } }}
        PaperProps={{
          sx: {
            width: { xs: "98vw", sm: "95vw" },
            maxWidth: "none !important",
            height: { xs: "85vh", sm: "92vh" },
            maxHeight: "none !important",
            m: 0,
            overflow: "hidden",
            bgcolor: "rgba(18, 18, 18, 0.92)",
            backdropFilter: "blur(12px)",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 24px 50px rgba(0,0,0,0.5)",
          },
        }}
      >
        {/* Unified Top-right light glass control bar */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-white/[0.08] backdrop-blur-md border border-white/[0.12] rounded-full p-1 shadow-lg select-none">
          <IconButton
            onClick={handleDownload}
            sx={{
              color: "rgba(255,255,255,0.8)",
              p: 1.2,
              "&:hover": { color: "white", bgcolor: "rgba(255,255,255,0.08)" },
            }}
            aria-label="Download image"
          >
            <FaDownload size={15} />
          </IconButton>
          <div className="w-[1px] h-5 bg-white/10 select-none" />
          <IconButton
            onClick={() => setOpen(false)}
            sx={{
              color: "rgba(255,255,255,0.8)",
              p: 1.2,
              "&:hover": { color: "white", bgcolor: "rgba(255,255,255,0.08)" },
            }}
            aria-label="Close"
          >
            <FaTimes size={15} />
          </IconButton>
        </div>

        <DialogContent sx={{ p: 0, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <img
            src={image.url}
            alt={image.title}
            className="max-w-full max-h-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
