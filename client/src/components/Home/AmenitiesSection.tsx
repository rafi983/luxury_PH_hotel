import FadeInOnScroll from '../Animation/FadeInOnScroll';

const AmenitiesSection = () => {
  const amenities = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'World-Class Spa',
      description: 'Rejuvenate with our signature treatments',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'Fitness Center',
      description: 'State-of-the-art equipment and facilities',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      title: 'Swimming Pool',
      description: 'Infinity pool with stunning city views',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      title: 'Business Center',
      description: 'Fully equipped meeting spaces',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      title: 'Fine Dining',
      description: 'Award-winning restaurants and bars',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
        </svg>
      ),
      title: 'Concierge Service',
      description: '24/7 personalized assistance',
    },
  ];

  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <FadeInOnScroll>
          <div className="text-center mb-16">
            <div className="w-16 h-px bg-amber-400/30 mx-auto mb-6"></div>
            <h2 className="text-4xl sm:text-5xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              World-Class Amenities
            </h2>
            <p className="text-gray-600 text-lg font-light max-w-2xl mx-auto" style={{ lineHeight: '1.7' }}>
              Experience unparalleled comfort and convenience with our thoughtfully curated amenities
            </p>
          </div>
        </FadeInOnScroll>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => (
            <FadeInOnScroll key={index} delay={index * 100}>
              <div className="bg-white p-8 hover:shadow-lg transition-all duration-300 group transform hover:-translate-y-1">
              <div className="text-gray-700 mb-4 group-hover:text-black transition-colors duration-300">
                {amenity.icon}
              </div>
              <h3 className="text-xl font-serif font-normal text-black mb-2 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                {amenity.title}
              </h3>
              <p className="text-gray-600 font-light" style={{ lineHeight: '1.7' }}>
                {amenity.description}
              </p>
            </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;

