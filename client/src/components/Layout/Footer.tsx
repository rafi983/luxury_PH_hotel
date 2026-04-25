import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-gray-400 text-sm font-light leading-relaxed" style={{ lineHeight: '1.7' }}>
              Experience refined elegance and sophisticated hospitality in the heart of Manila.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-light mb-4 text-white tracking-wide uppercase" style={{ letterSpacing: '0.1em' }}>
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-gray-400 font-light">
              <li>
                <a href="/" className="hover:text-white transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/rooms" className="hover:text-white transition-colors duration-300">
                  Rooms & Suites
                </a>
              </li>
              <li>
                <a href="/dining" className="hover:text-white transition-colors duration-300">
                  Dining
                </a>
              </li>
              <li>
                <a href="/booking" className="hover:text-white transition-colors duration-300">
                  Reservations
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-light mb-4 text-white tracking-wide uppercase" style={{ letterSpacing: '0.1em' }}>
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-gray-400 font-light leading-relaxed">
              <li>123 Ayala Avenue</li>
              <li>Makati, Metro Manila</li>
              <li>
                <a href="tel:+6321234567" className="hover:text-white transition-colors duration-300">
                  +63 2 1234 5678
                </a>
              </li>
              <li>
                <a href="mailto:info@luxuryphhotel.com" className="hover:text-white transition-colors duration-300">
                  info@luxuryphhotel.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 text-center text-xs text-gray-500 font-light tracking-wide uppercase" style={{ letterSpacing: '0.1em' }}>
          <p>&copy; {new Date().getFullYear()} Luxury PH Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

