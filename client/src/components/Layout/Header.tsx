import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Logo from './Logo';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');
    const name = localStorage.getItem('userName');
    setIsAuthenticated(!!token);
    setUserRole(role);
    setUserName(name);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    setIsAuthenticated(false);
    setUserRole(null);
    setUserName(null);
    navigate('/');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
      isHomePage ? 'bg-white/5 border-white/10' : 'bg-white/95 border-gray-200'
    }`}>
      <nav className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <Link
              to="/"
              className={`transition-all duration-300 font-light text-sm tracking-wide relative group ${
                isHomePage ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
              }`}
              style={{ letterSpacing: '0.05em', fontWeight: 300 }}
            >
              Home
              <span className={`absolute bottom-0 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                isHomePage ? 'bg-white' : 'bg-black'
              }`}></span>
            </Link>
            <Link
              to="/rooms"
              className={`transition-all duration-300 font-light text-sm tracking-wide relative group ${
                isHomePage ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
              }`}
              style={{ letterSpacing: '0.05em', fontWeight: 300 }}
            >
              Rooms & Suites
              <span className={`absolute bottom-0 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                isHomePage ? 'bg-white' : 'bg-black'
              }`}></span>
            </Link>
            <Link
              to="/dining"
              className={`transition-all duration-300 font-light text-sm tracking-wide relative group ${
                isHomePage ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
              }`}
              style={{ letterSpacing: '0.05em', fontWeight: 300 }}
            >
              Dining
              <span className={`absolute bottom-0 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                isHomePage ? 'bg-white' : 'bg-black'
              }`}></span>
            </Link>
            <Link
              to="/contact"
              className={`transition-all duration-300 font-light text-sm tracking-wide relative group ${
                isHomePage ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
              }`}
              style={{ letterSpacing: '0.05em', fontWeight: 300 }}
            >
              Contact
              <span className={`absolute bottom-0 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                isHomePage ? 'bg-white' : 'bg-black'
              }`}></span>
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                {userRole === 'admin' ? (
                  <Link
                    to="/admin/dashboard"
                    className={`transition-all duration-300 font-light text-sm tracking-wide relative group ${
                      isHomePage ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
                    }`}
                    style={{ letterSpacing: '0.05em', fontWeight: 300 }}
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className={`transition-all duration-300 font-light text-sm tracking-wide relative group ${
                      isHomePage ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
                    }`}
                    style={{ letterSpacing: '0.05em', fontWeight: 300 }}
                  >
                    My Bookings
                  </Link>
                )}
                <span className={`text-sm ${isHomePage ? 'text-white/60' : 'text-black/60'}`}>
                  {userName}
                </span>
                <button
                  onClick={handleLogout}
                  className={`px-4 py-2 border transition-all duration-300 font-light text-sm tracking-wide uppercase ${
                    isHomePage
                      ? 'border-white/30 text-white hover:bg-white/10'
                      : 'border-gray-300 text-black hover:bg-black hover:text-white'
                  }`}
                  style={{ letterSpacing: '0.1em' }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className={`px-4 py-2 border transition-all duration-300 font-light text-sm tracking-wide uppercase ${
                    isHomePage
                      ? 'border-white/30 text-white hover:bg-white/10'
                      : 'border-gray-300 text-black hover:bg-black hover:text-white'
                  }`}
                  style={{ letterSpacing: '0.1em' }}
                >
                  Login
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden transition-colors duration-300 ${
              isHomePage ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
            }`}
            aria-label="Menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-md">
            <div className="py-4 space-y-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                style={{ letterSpacing: '0.05em' }}
              >
                Home
              </Link>
              <Link
                to="/rooms"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                style={{ letterSpacing: '0.05em' }}
              >
                Rooms & Suites
              </Link>
              <Link
                to="/dining"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                style={{ letterSpacing: '0.05em' }}
              >
                Dining
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                style={{ letterSpacing: '0.05em' }}
              >
                Contact
              </Link>
              {isAuthenticated ? (
                <>
                  {userRole === 'admin' ? (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                      style={{ letterSpacing: '0.05em' }}
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                      style={{ letterSpacing: '0.05em' }}
                    >
                      My Bookings
                    </Link>
                  )}
                  <div className="px-6 text-white/60 text-sm">{userName}</div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 text-white/80 hover:text-white transition-colors duration-300 font-light text-sm tracking-wide"
                  style={{ letterSpacing: '0.05em' }}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
