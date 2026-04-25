const DiningPage = () => {
  const restaurants = [
    {
      name: 'The Grand Restaurant',
      type: 'Fine Dining',
      cuisine: 'International',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070',
      description: 'An elegant fine dining experience featuring international cuisine with a modern twist. Our award-winning chefs create seasonal menus using the finest ingredients.',
      hours: '6:00 PM - 11:00 PM',
      dressCode: 'Smart Casual',
      capacity: '80 guests',
    },
    {
      name: 'The Terrace Lounge',
      type: 'Casual Dining',
      cuisine: 'Fusion',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974',
      description: 'Relaxed al fresco dining with stunning city views. Enjoy innovative fusion cuisine and handcrafted cocktails in a sophisticated yet comfortable setting.',
      hours: '12:00 PM - 10:00 PM',
      dressCode: 'Casual',
      capacity: '120 guests',
    },
    {
      name: 'Sky Bar',
      type: 'Bar & Lounge',
      cuisine: 'Small Plates',
      image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=1974',
      description: 'Rooftop bar offering panoramic views of the city skyline. Perfect for evening drinks and light bites, featuring an extensive wine and cocktail selection.',
      hours: '5:00 PM - 2:00 AM',
      dressCode: 'Smart Casual',
      capacity: '60 guests',
    },
    {
      name: 'The Breakfast Room',
      type: 'Café',
      cuisine: 'Continental',
      image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070',
      description: 'Start your day with our elegant breakfast buffet featuring continental favorites and local specialties. Available exclusively for hotel guests.',
      hours: '6:00 AM - 11:00 AM',
      dressCode: 'Casual',
      capacity: '100 guests',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-black text-white py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="w-16 h-px bg-white/30 mb-6"></div>
          <h1 className="text-4xl sm:text-5xl font-serif font-normal mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
            Dining & Restaurants
          </h1>
          <p className="text-white/70 text-lg font-light max-w-2xl" style={{ lineHeight: '1.7' }}>
            Discover our exceptional dining venues, each offering a unique culinary experience
          </p>
        </div>
      </section>

      {/* Restaurants Grid */}
      <section className="py-16 px-6 sm:px-8 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {restaurants.map((restaurant, index) => (
              <div key={index} className="group">
                <div className="relative h-[400px] overflow-hidden mb-6">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${restaurant.image}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Badge */}
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2">
                    <span className="text-black text-sm font-light tracking-wide uppercase" style={{ letterSpacing: '0.1em' }}>
                      {restaurant.type}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-serif font-normal text-black mb-2 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                    {restaurant.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 font-light uppercase tracking-wider" style={{ letterSpacing: '0.1em' }}>
                    {restaurant.cuisine} Cuisine
                  </p>
                  <p className="text-gray-600 mb-6 font-light leading-relaxed" style={{ lineHeight: '1.8' }}>
                    {restaurant.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-light">{restaurant.hours}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="font-light">Dress Code: {restaurant.dressCode}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="font-light">Capacity: {restaurant.capacity}</span>
                    </div>
                  </div>

                  <a
                    href="/contact"
                    className="inline-block px-8 py-3 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 font-light text-sm tracking-wide uppercase"
                    style={{ letterSpacing: '0.1em' }}
                  >
                    Make Reservation
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Dining Section */}
      <section className="py-16 px-6 sm:px-8 lg:px-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="w-16 h-px bg-amber-400/30 mx-auto mb-6"></div>
            <h2 className="text-4xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              Private Dining & Events
            </h2>
            <p className="text-gray-600 text-lg font-light max-w-2xl mx-auto" style={{ lineHeight: '1.7' }}>
              Host your special events in our elegant private dining spaces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8">
              <h3 className="text-2xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                Private Rooms
              </h3>
              <p className="text-gray-600 mb-6 font-light leading-relaxed" style={{ lineHeight: '1.8' }}>
                Intimate private dining rooms perfect for business meetings, family gatherings, or special celebrations. Customized menus and personalized service available.
              </p>
              <ul className="space-y-2 text-gray-600 font-light">
                <li>• Accommodates 10-50 guests</li>
                <li>• Customized menus available</li>
                <li>• Audio-visual equipment</li>
                <li>• Dedicated service staff</li>
              </ul>
            </div>

            <div className="bg-white p-8">
              <h3 className="text-2xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                Event Catering
              </h3>
              <p className="text-gray-600 mb-6 font-light leading-relaxed" style={{ lineHeight: '1.8' }}>
                Our culinary team can create memorable dining experiences for your events, whether in our venues or at your preferred location.
              </p>
              <ul className="space-y-2 text-gray-600 font-light">
                <li>• Custom event menus</li>
                <li>• Off-site catering available</li>
                <li>• Bar service and beverage packages</li>
                <li>• Dietary requirements accommodated</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="/contact"
              className="inline-block px-10 py-3.5 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase"
              style={{ letterSpacing: '0.1em' }}
            >
              Inquire About Private Dining
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DiningPage;

