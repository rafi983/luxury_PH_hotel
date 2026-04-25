import { Link } from 'react-router-dom';
import LazyImage from '../Image/LazyImage';
import FadeInOnScroll from '../Animation/FadeInOnScroll';

const RoomsSection = () => {
  const rooms = [
    {
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070",
      type: 'Deluxe Suite',
      description: 'Spacious accommodations with stunning city views',
      price: 'From $450',
    },
    {
      image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070",
      type: 'Presidential Suite',
      description: 'Ultimate luxury with private terrace and butler service',
      price: 'From $1,200',
    },
    {
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070",
      type: 'Executive Room',
      description: 'Elegant comfort in the heart of the city',
      price: 'From $320',
    },
  ];

  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-white">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <FadeInOnScroll>
          <div className="text-center mb-16">
            <div className="w-16 h-px bg-amber-400/30 mx-auto mb-6"></div>
            <h2 className="text-4xl sm:text-5xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              Accommodations
            </h2>
            <p className="text-gray-600 text-lg font-light max-w-2xl mx-auto" style={{ lineHeight: '1.7' }}>
              Each room and suite is thoughtfully designed to provide an exceptional stay
            </p>
          </div>
        </FadeInOnScroll>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <FadeInOnScroll key={index} delay={index * 150}>
              <div className="group transition-all duration-300 hover:shadow-xl">
                <div className="relative h-[400px] overflow-hidden mb-6 rounded-sm">
                  <LazyImage
                    src={room.image}
                    alt={room.type}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-2xl font-serif font-normal text-black mb-2 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                {room.type}
              </h3>
              <p className="text-gray-600 mb-4 font-light" style={{ lineHeight: '1.7' }}>
                {room.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-black font-light tracking-wide" style={{ letterSpacing: '0.05em' }}>
                  {room.price} / night
                </span>
                <Link
                  to="/rooms"
                  className="text-black border-b border-black/20 hover:border-black transition-colors duration-300 font-light text-sm tracking-wide uppercase"
                  style={{ letterSpacing: '0.1em' }}
                >
                  View Details
                </Link>
              </div>
            </div>
            </FadeInOnScroll>
          ))}
        </div>

        {/* View All Button */}
        <FadeInOnScroll delay={450}>
          <div className="text-center mt-12">
            <Link
              to="/rooms"
              className="inline-block px-10 py-3.5 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 font-light text-sm tracking-wide uppercase"
              style={{ letterSpacing: '0.1em' }}
            >
              View All Rooms & Suites
            </Link>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
};

export default RoomsSection;

