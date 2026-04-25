import FadeInOnScroll from '../Animation/FadeInOnScroll';
import LazyImage from '../Image/LazyImage';

const AboutSection = () => {
  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <FadeInOnScroll direction="right">
            <div>
              <div className="w-16 h-px bg-amber-400/30 mb-8"></div>
              <h2 className="text-4xl sm:text-5xl font-serif font-normal text-black mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                A Sanctuary of Refined Elegance
              </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 font-light" style={{ lineHeight: '1.8' }}>
              Nestled in the heart of Manila, Luxury PH Hotel represents the pinnacle of sophisticated hospitality. 
              Our commitment to excellence is reflected in every detail, from our meticulously designed accommodations 
              to our world-class service.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed font-light" style={{ lineHeight: '1.8' }}>
              Experience a haven where timeless elegance meets contemporary comfort, creating an atmosphere 
              of unparalleled luxury for discerning travelers.
            </p>
            </div>
          </FadeInOnScroll>

          {/* Image */}
          <FadeInOnScroll direction="left" delay={200}>
            <div className="relative h-[500px] overflow-hidden rounded-sm">
              <LazyImage
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2070"
                alt="Luxury PH Hotel"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

