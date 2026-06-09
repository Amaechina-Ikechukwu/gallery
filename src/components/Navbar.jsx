import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 right-0 py-8 px-6 sm:px-12 flex justify-center items-center z-50 select-none animate-fade-in">
      {/* Centered Navigation Menu */}
      <nav className="flex gap-6 sm:gap-8 text-xs sm:text-sm font-semibold tracking-widest uppercase">
        <Link
          to="/"
          className="text-white hover:text-gray-300 transition-colors"
        >
          Home
        </Link>
        <Link
          to="/gallery"
          className="text-white hover:text-gray-300 transition-colors"
        >
          Gallery
        </Link>
        <Link
          to="/favorites"
          className="text-white hover:text-gray-300 transition-colors"
        >
          Favorites
        </Link>
        <Link
          to="/about"
          className="text-white hover:text-gray-300 transition-colors"
        >
          About
        </Link>
      </nav>

      {/* Floating Top-Right Social Links */}
      <div className="absolute right-6 sm:right-12 flex gap-4 text-white/70">
        <a
          href="https://github.com/Amaechina-Ikechukwu"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
          aria-label="GitHub"
        >
          <FaGithub size={18} />
        </a>
        <a
          href="https://x.com/iam_ikay1"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
          aria-label="X (Twitter)"
        >
          <FaXTwitter size={18} />
        </a>
      </div>
    </header>
  );
}
