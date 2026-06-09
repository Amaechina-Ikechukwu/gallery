import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full flex flex-col select-none font-sans">
      {/* Hero Section */}
      <section
        className="relative h-screen w-full flex flex-col items-center justify-center text-white bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('https://picsum.photos/id/1015/1920/1080')",
        }}
      >
        {/* Match standard overlay opacity (rgba) */}
        <div className="absolute inset-0 bg-black/60" />



        {/* Main Content - revealing with delay */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-16">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 font-serif opacity-0 animate-reveal-fast">
            Discover Beautiful Images
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-100 mb-12 max-w-2xl mx-auto leading-relaxed opacity-0 animate-reveal-slow">
            Explore our curated collection of stunning photographs from talented creators around the world.
          </p>
        </div>
      </section>

      {/* Next Section (Parallax scroll with higher RGBA and picture background) */}
      <section
        className="relative min-h-screen w-full flex flex-col items-center justify-center text-white bg-cover bg-center bg-fixed py-24 px-4"
        style={{
          backgroundImage: "url('https://picsum.photos/id/1016/1920/1080')",
        }}
      >
        {/* Higher opacity overlay (rgba) */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content of the next section */}
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-16 tracking-tight font-serif">
            Explore Our Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Curated Collection",
                desc: "Hand-picked high-quality images across multiple categories.",
              },
              {
                title: "Easy Search",
                desc: "Quickly find the perfect image with our powerful search and filters.",
              },
              {
                title: "Save Favorites",
                desc: "Bookmark your favorite images and access them anytime.",
              },
            ].map(({ title, desc }) => (
              <div
                key={title}
                className="bg-gradient-to-b from-white/[0.03] to-white/[0.00] backdrop-blur-[4px] border border-white/[0.07] p-8 sm:p-10 rounded-lg text-center hover:from-white/[0.06] hover:to-white/[0.01] transition-all duration-500 transform hover:-translate-y-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.15)]"
              >
                <h3 className="text-xl sm:text-2xl font-bold mb-4 font-sans tracking-wide">{title}</h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans font-light">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
