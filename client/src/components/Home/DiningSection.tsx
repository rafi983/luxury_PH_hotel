import { Link } from 'react-router-dom';
import FadeInOnScroll from '../Animation/FadeInOnScroll';
import LazyImage from '../Image/LazyImage';

const DiningSection = () => {
  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-black text-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <FadeInOnScroll direction="left" className="order-2 lg:order-1">
            <div className="relative h-[600px] overflow-hidden rounded-sm">
              <LazyImage
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070"
                alt="Fine Dining"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </FadeInOnScroll>

          {/* Content */}
          <FadeInOnScroll direction="right" className="order-1 lg:order-2">
            <div>
            <div className="w-16 h-px bg-white/20 mb-8"></div>
            <h2 className="text-4xl sm:text-5xl font-serif font-normal text-white mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              Culinary Excellence
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-6 font-light" style={{ lineHeight: '1.8' }}>
              Indulge in a world of flavors at our award-winning restaurants. Our master chefs craft 
              exquisite dishes using the finest local and international ingredients, creating memorable 
              dining experiences that celebrate culinary artistry.
            </p>
            <p className="text-white/70 text-lg leading-relaxed mb-8 font-light" style={{ lineHeight: '1.8' }}>
              From intimate fine dining to relaxed al fresco settings, discover a diverse range of 
              gastronomic delights complemented by an extensive selection of wines and cocktails.
            </p>
            <Link
              to="/dining"
              className="inline-block px-10 py-3.5 border border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-light text-sm tracking-wide uppercase"
              style={{ letterSpacing: '0.1em' }}
            >
              Explore Our Restaurants
            </Link>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
};

export default DiningSection;

