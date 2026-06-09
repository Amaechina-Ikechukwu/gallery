import { FaGithub } from "react-icons/fa";

export default function About() {
  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center bg-fixed select-none font-sans text-white"
      style={{
        backgroundImage: "url('https://picsum.photos/id/1019/1920/1080')",
      }}
    >
      {/* Dark overlay (rgba) */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Main Content Wrapper */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-2 font-serif">
              About
            </h1>
            <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto leading-relaxed">
              A modern image gallery built with React.
            </p>
          </div>

          {/* Glass Content Cards */}
          <div className="space-y-8">
            <section className="bg-gradient-to-b from-white/[0.04] to-white/[0.00] backdrop-blur-[4px] border border-white/[0.07] p-8 sm:p-10 rounded-lg shadow-2xl">
              <h2 className="text-xl sm:text-2xl font-bold font-serif mb-4">
                What is ImageGallery?
              </h2>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-light">
                ImageGallery is a beautifully designed web application for browsing
                and discovering high-quality images. Built with modern web
                technologies, it offers a seamless experience for exploring curated
                collections across various categories.
              </p>
            </section>

            <section className="bg-gradient-to-b from-white/[0.04] to-white/[0.00] backdrop-blur-[4px] border border-white/[0.07] p-8 sm:p-10 rounded-lg shadow-2xl">
              <h2 className="text-xl sm:text-2xl font-bold font-serif mb-6">
                Tech Stack
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
                {[
                  { name: "React 19", desc: "UI Framework" },
                  { name: "Vite", desc: "Build Tool" },
                  { name: "Tailwind CSS", desc: "Styling" },
                  { name: "Material UI", desc: "Components" },
                  { name: "React Router", desc: "Routing" },
                  { name: "React Icons", desc: "Icons" },
                ].map(({ name, desc }) => (
                  <div
                    key={name}
                    className="bg-white/[0.04] border border-white/[0.08] rounded-md p-4 text-center hover:bg-white/[0.08] transition-all"
                  >
                    <div className="font-semibold text-xs sm:text-sm tracking-wide">
                      {name}
                    </div>
                    <div className="text-[10px] sm:text-xs text-gray-300 mt-1">
                      {desc}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-gradient-to-b from-white/[0.04] to-white/[0.00] backdrop-blur-[4px] border border-white/[0.07] p-8 sm:p-10 rounded-lg shadow-2xl">
              <h2 className="text-xl sm:text-2xl font-bold font-serif mb-4">
                Get in Touch
              </h2>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-6 font-light">
                Have questions or feedback? We'd love to hear from you.
              </p>
              <a
                href="https://github.com/Amaechina-Ikechukwu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/15 rounded-full transition-all text-xs font-semibold tracking-wider uppercase"
              >
                <FaGithub size={14} />
                View on GitHub
              </a>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
