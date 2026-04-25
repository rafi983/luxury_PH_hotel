import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Subtle Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-[20s] ease-out"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070')",
          }}
        >
          {/* Subtle gradient overlay - very refined */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60"></div>
        </div>
      </div>

      {/* Content - More refined and spacious */}
      <div className="relative z-10 text-center px-6 sm:px-8 lg:px-12 max-w-5xl mx-auto">
        {/* Small accent line - subtle detail */}
        <div
          className={`mx-auto w-16 h-px bg-white/20 mb-12 transform transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        ></div>

        {/* Hotel Name - Refined typography */}
        <h1
          className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-normal text-white mb-4 transform transition-all duration-1000 delay-100 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{
            letterSpacing: '0.02em',
            fontWeight: 400,
            lineHeight: '1.1',
          }}
        >
          Luxury PH Hotel
        </h1>

        {/* Elegant divider - subtle gold accent */}
        <div
          className={`mx-auto w-20 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent my-8 transform transition-all duration-1000 delay-200 ${
            isLoaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        ></div>

        {/* Tagline - Refined and elegant */}
        <p
          className={`text-lg sm:text-xl md:text-2xl text-white/95 font-serif font-light mb-12 transform transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{
            letterSpacing: '0.05em',
            fontWeight: 300,
            lineHeight: '1.6',
          }}
        >
          Experience refined elegance in the heart of Manila
        </p>

        {/* CTA Buttons - Sophisticated and minimal */}
        <div
          className={`flex flex-col sm:flex-row gap-5 justify-center items-center transform transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <Link
            to="/booking"
            className="px-10 py-3.5 bg-white text-black font-light text-sm tracking-wide transition-all duration-300 hover:bg-white/95 border border-white/20 transform hover:scale-105"
            style={{
              letterSpacing: '0.08em',
              fontWeight: 300,
            }}
          >
            Reserve Your Stay
          </Link>
          <Link
            to="/rooms"
            className="px-10 py-3.5 border border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-light text-sm tracking-wide transition-all duration-300 backdrop-blur-sm transform hover:scale-105"
            style={{
              letterSpacing: '0.08em',
              fontWeight: 300,
            }}
          >
            View Accommodations
          </Link>
        </div>
      </div>

      {/* Scroll indicator - refined and subtle */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10 text-white/40 hover:text-white/70 transition-all duration-500 group"
        aria-label="Scroll down"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-light tracking-widest uppercase" style={{ letterSpacing: '0.15em' }}>
            Discover
          </span>
          <svg
            className="w-5 h-5 transition-transform duration-500 group-hover:translate-y-1"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </button>
    </section>
  );
};

export default Hero;
