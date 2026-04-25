import FadeInOnScroll from '../Animation/FadeInOnScroll';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "An absolutely exceptional experience. Every detail was perfect, from the elegant accommodations to the impeccable service.",
      author: "Sarah Chen",
      location: "Singapore",
      rating: 5,
    },
    {
      quote: "The epitome of luxury hospitality. The staff's attention to detail and genuine care made our stay truly memorable.",
      author: "James Mitchell",
      location: "London",
      rating: 5,
    },
    {
      quote: "A haven of tranquility and elegance. We couldn't have asked for a more perfect stay in Manila.",
      author: "Maria Rodriguez",
      location: "Barcelona",
      rating: 5,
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
              Guest Experiences
            </h2>
            <p className="text-gray-600 text-lg font-light max-w-2xl mx-auto" style={{ lineHeight: '1.7' }}>
              Discover what our guests have to say about their stay
            </p>
          </div>
        </FadeInOnScroll>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <FadeInOnScroll key={index} delay={index * 150}>
              <div className="bg-white p-8 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
              {/* Rating Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              {/* Quote */}
              <p className="text-gray-700 mb-6 font-light italic" style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div>
                <p className="text-black font-light tracking-wide" style={{ letterSpacing: '0.05em' }}>
                  {testimonial.author}
                </p>
                <p className="text-gray-500 text-sm font-light">
                  {testimonial.location}
                </p>
              </div>
            </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

