import { Link } from 'react-router-dom';
import FadeInOnScroll from '../Animation/FadeInOnScroll';

const CTASection = () => {
  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-white">
      <div className="container mx-auto max-w-4xl text-center">
        <FadeInOnScroll>
          <div className="w-16 h-px bg-amber-400/30 mx-auto mb-8"></div>
          <h2 className="text-4xl sm:text-5xl font-serif font-normal text-black mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
            Begin Your Journey
          </h2>
          <p className="text-gray-600 text-lg mb-12 font-light max-w-2xl mx-auto" style={{ lineHeight: '1.8' }}>
            Experience the pinnacle of luxury hospitality. Reserve your stay and discover 
            why Luxury PH Hotel is the preferred choice for discerning travelers.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              to="/booking"
              className="px-10 py-3.5 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase transform hover:scale-105"
              style={{ letterSpacing: '0.1em' }}
            >
              Make a Reservation
            </Link>
            <Link
              to="/contact"
              className="px-10 py-3.5 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 font-light text-sm tracking-wide uppercase transform hover:scale-105"
              style={{ letterSpacing: '0.1em' }}
            >
              Contact Us
            </Link>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
};

export default CTASection;

