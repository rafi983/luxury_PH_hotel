import { useState, useEffect } from 'react';
import { bookingsApi } from '../services/api';
import { Link } from 'react-router-dom';
import Spinner from '../components/Loading/Spinner';
import FadeInOnScroll from '../components/Animation/FadeInOnScroll';

interface Booking {
  _id: string;
  room: {
    _id: string;
    name: string;
    type: string;
    images: string[];
  };
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  guestInfo?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  createdAt: string;
}

const CustomerDashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await bookingsApi.getMyBookings();
        if (response.data.status === 'success') {
          setBookings(response.data.data.bookings);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load bookings');
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingsApi.cancel(bookingId);
      setBookings((prev) => prev.filter((b) => b._id !== bookingId));
      alert('Booking cancelled successfully');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-black text-white py-16 px-6">
        <FadeInOnScroll>
          <div className="container mx-auto max-w-7xl">
            <div className="w-16 h-px bg-white/30 mb-6"></div>
            <h1 className="text-4xl sm:text-5xl font-serif font-normal mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              My Reservations
            </h1>
            <p className="text-white/70 text-lg font-light">View and manage your bookings</p>
          </div>
        </FadeInOnScroll>
      </section>

      <div className="container mx-auto max-w-7xl px-6 py-12">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {bookings.length === 0 ? (
          <FadeInOnScroll>
            <div className="bg-white border border-gray-200 p-12 text-center">
              <h2 className="text-2xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                No Reservations Yet
              </h2>
              <p className="text-gray-600 font-light mb-8">
                Start planning your stay with us
              </p>
              <Link
                to="/rooms"
                className="inline-block px-8 py-3 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase"
                style={{ letterSpacing: '0.1em' }}
              >
                Browse Rooms
              </Link>
            </div>
          </FadeInOnScroll>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {bookings.map((booking, index) => (
              <FadeInOnScroll key={booking._id} delay={index * 0.1}>
                <div className="bg-white border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
                  {/* Room Image */}
                  <div className="relative h-48 bg-black overflow-hidden mb-6">
                    <img
                      src={booking.room.images?.[0] || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070'}
                      alt={booking.room.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                  </div>

                  {/* Booking Details */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-serif font-normal text-black mb-2 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                        {booking.room.name}
                      </h3>
                      <p className="text-sm text-gray-500 font-light uppercase tracking-wider" style={{ letterSpacing: '0.1em' }}>
                        {booking.room.type}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm font-light">Status:</span>
                      <span
                        className={`px-3 py-1 text-xs uppercase tracking-wider font-light ${getStatusColor(booking.status)}`}
                        style={{ letterSpacing: '0.1em' }}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-light">Check-in:</span>
                        <span className="text-black font-light">
                          {new Date(booking.checkIn).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-light">Check-out:</span>
                        <span className="text-black font-light">
                          {new Date(booking.checkOut).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-light">Guests:</span>
                        <span className="text-black font-light">{booking.guests}</span>
                      </div>
                      <div className="flex justify-between border-t border-gray-200 pt-2">
                        <span className="text-gray-600 font-light">Total Amount:</span>
                        <span className="text-xl font-serif font-normal text-black">
                          ${booking.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Booking ID */}
                    <div className="pt-2 border-t border-gray-200">
                      <p className="text-xs text-gray-500 font-light">
                        Booking ID: {booking._id.slice(-8).toUpperCase()}
                      </p>
                    </div>

                    {/* Actions */}
                    {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                      <div className="pt-4">
                        <button
                          onClick={() => handleCancelBooking(booking._id)}
                          className="w-full px-6 py-2 border border-red-300 text-red-600 hover:bg-red-50 transition-all duration-300 font-light text-sm tracking-wide uppercase"
                          style={{ letterSpacing: '0.1em' }}
                        >
                          Cancel Booking
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;

