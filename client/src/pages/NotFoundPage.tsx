import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-serif font-normal text-gray-200 mb-4" style={{ letterSpacing: '0.02em' }}>
            404
          </h1>
          <h2 className="text-4xl sm:text-5xl font-serif font-normal text-black mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
            Page Not Found
          </h2>
          <p className="text-gray-600 text-lg font-light mb-12 max-w-md mx-auto" style={{ lineHeight: '1.7' }}>
            The page you're looking for doesn't exist or has been moved. Return to our homepage or explore our accommodations.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-block px-10 py-3.5 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase"
            style={{ letterSpacing: '0.1em' }}
          >
            Return Home
          </Link>
          <Link
            to="/rooms"
            className="inline-block px-10 py-3.5 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 font-light text-sm tracking-wide uppercase"
            style={{ letterSpacing: '0.1em' }}
          >
            View Rooms
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;

