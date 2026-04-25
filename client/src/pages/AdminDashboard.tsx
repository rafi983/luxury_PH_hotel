import { useState, useEffect } from 'react';
import { adminApi, bookingsApi } from '../services/api';
import Spinner from '../components/Loading/Spinner';
import FadeInOnScroll from '../components/Animation/FadeInOnScroll';

interface DashboardStats {
  bookings: {
    total: number;
    pending: number;
    confirmed: number;
    cancelled: number;
  };
  rooms: {
    total: number;
    available: number;
    occupied: number;
  };
  reviews: number;
  users: number;
  revenue: number;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [allBookings, setAllBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAllBookings, setShowAllBookings] = useState(false);
  const [loadingBookings, setLoadingBookings] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await adminApi.getDashboard();
        if (response.data.status === 'success') {
          setStats(response.data.data.stats);
          setRecentBookings(response.data.data.recentBookings || []);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const fetchAllBookings = async () => {
    try {
      setLoadingBookings(true);
      const response = await bookingsApi.getAll();
      if (response.data.status === 'success') {
        setAllBookings(response.data.data.bookings);
      }
    } catch (error) {
      console.error('Error fetching all bookings:', error);
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleUpdateBookingStatus = async (bookingId: string, newStatus: string) => {
    try {
      await adminApi.updateBookingStatus(bookingId, newStatus);
      // Refresh bookings
      const response = await bookingsApi.getAll();
      if (response.data.status === 'success') {
        setAllBookings(response.data.data.bookings);
      }
      // Update recent bookings in stats
      const dashboardResponse = await adminApi.getDashboard();
      if (dashboardResponse.data.status === 'success') {
        setRecentBookings(dashboardResponse.data.data.recentBookings || []);
        setStats(dashboardResponse.data.data.stats);
      }
      alert('Booking status updated successfully');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to update booking status');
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
              Admin Dashboard
            </h1>
            <p className="text-white/70 text-lg font-light">Manage your hotel operations</p>
          </div>
        </FadeInOnScroll>
      </section>

      <div className="container mx-auto max-w-7xl px-6 py-12">
        {stats && (
          <>
            {/* Stats Grid */}
            <FadeInOnScroll>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="bg-white border border-gray-200 p-6">
                  <div className="text-gray-500 text-sm uppercase tracking-wider mb-2 font-light" style={{ letterSpacing: '0.1em' }}>
                    Total Bookings
                  </div>
                  <div className="text-3xl font-serif font-normal text-black">{stats.bookings.total}</div>
                </div>
                <div className="bg-white border border-gray-200 p-6">
                  <div className="text-gray-500 text-sm uppercase tracking-wider mb-2 font-light" style={{ letterSpacing: '0.1em' }}>
                    Pending Bookings
                  </div>
                  <div className="text-3xl font-serif font-normal text-black">{stats.bookings.pending}</div>
                </div>
                <div className="bg-white border border-gray-200 p-6">
                  <div className="text-gray-500 text-sm uppercase tracking-wider mb-2 font-light" style={{ letterSpacing: '0.1em' }}>
                    Available Rooms
                  </div>
                  <div className="text-3xl font-serif font-normal text-black">{stats.rooms.available}</div>
                </div>
                <div className="bg-white border border-gray-200 p-6">
                  <div className="text-gray-500 text-sm uppercase tracking-wider mb-2 font-light" style={{ letterSpacing: '0.1em' }}>
                    Total Revenue
                  </div>
                  <div className="text-3xl font-serif font-normal text-black">${stats.revenue.toFixed(2)}</div>
                </div>
              </div>
            </FadeInOnScroll>

            {/* Recent Bookings */}
            <FadeInOnScroll delay={0.2}>
              <div className="bg-white border border-gray-200 p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-serif font-normal text-black tracking-wide" style={{ letterSpacing: '0.02em' }}>
                    {showAllBookings ? 'All Bookings' : 'Recent Bookings'}
                  </h2>
                  <button
                    onClick={() => {
                      if (!showAllBookings) {
                        fetchAllBookings();
                      }
                      setShowAllBookings(!showAllBookings);
                    }}
                    className="px-4 py-2 border border-gray-300 text-black hover:bg-black hover:text-white transition-all duration-300 font-light text-sm tracking-wide uppercase"
                    style={{ letterSpacing: '0.1em' }}
                  >
                    {showAllBookings ? 'Show Recent' : 'View All'}
                  </button>
                </div>
                {loadingBookings && showAllBookings ? (
                  <div className="flex justify-center py-12">
                    <Spinner size="lg" />
                  </div>
                ) : (showAllBookings ? allBookings : recentBookings).length === 0 ? (
                  <p className="text-gray-600 font-light">No bookings found</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 text-sm uppercase tracking-wider font-light text-gray-600" style={{ letterSpacing: '0.1em' }}>
                            Guest
                          </th>
                          <th className="text-left py-3 px-4 text-sm uppercase tracking-wider font-light text-gray-600" style={{ letterSpacing: '0.1em' }}>
                            Room
                          </th>
                          <th className="text-left py-3 px-4 text-sm uppercase tracking-wider font-light text-gray-600" style={{ letterSpacing: '0.1em' }}>
                            Dates
                          </th>
                          <th className="text-left py-3 px-4 text-sm uppercase tracking-wider font-light text-gray-600" style={{ letterSpacing: '0.1em' }}>
                            Status
                          </th>
                          <th className="text-left py-3 px-4 text-sm uppercase tracking-wider font-light text-gray-600" style={{ letterSpacing: '0.1em' }}>
                            Total
                          </th>
                          {showAllBookings && (
                            <th className="text-left py-3 px-4 text-sm uppercase tracking-wider font-light text-gray-600" style={{ letterSpacing: '0.1em' }}>
                              Actions
                            </th>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {(showAllBookings ? allBookings : recentBookings).map((booking: any) => (
                          <tr key={booking._id} className="border-b border-gray-100">
                            <td className="py-3 px-4 font-light text-gray-700">
                              {booking.guestInfo?.firstName} {booking.guestInfo?.lastName}
                            </td>
                            <td className="py-3 px-4 font-light text-gray-700">
                              {typeof booking.room === 'object' ? booking.room.name : 'N/A'}
                            </td>
                            <td className="py-3 px-4 font-light text-gray-700 text-sm">
                              {new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}
                            </td>
                            <td className="py-3 px-4">
                              {showAllBookings ? (
                                <select
                                  value={booking.status}
                                  onChange={(e) => handleUpdateBookingStatus(booking._id, e.target.value)}
                                  className={`px-3 py-1 text-xs uppercase tracking-wider font-light border rounded ${
                                    booking.status === 'confirmed'
                                      ? 'bg-green-100 text-green-700 border-green-300'
                                      : booking.status === 'pending'
                                      ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
                                      : 'bg-red-100 text-red-700 border-red-300'
                                  }`}
                                  style={{ letterSpacing: '0.1em' }}
                                >
                                  <option value="pending">Pending</option>
                                  <option value="confirmed">Confirmed</option>
                                  <option value="cancelled">Cancelled</option>
                                  <option value="completed">Completed</option>
                                </select>
                              ) : (
                                <span
                                  className={`px-3 py-1 text-xs uppercase tracking-wider font-light ${
                                    booking.status === 'confirmed'
                                      ? 'bg-green-100 text-green-700'
                                      : booking.status === 'pending'
                                      ? 'bg-yellow-100 text-yellow-700'
                                      : 'bg-red-100 text-red-700'
                                  }`}
                                  style={{ letterSpacing: '0.1em' }}
                                >
                                  {booking.status}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 font-light text-gray-700">
                              ${booking.totalPrice?.toFixed(2) || '0.00'}
                            </td>
                            {showAllBookings && (
                              <td className="py-3 px-4">
                                <button
                                  onClick={() => handleUpdateBookingStatus(booking._id, booking.status === 'cancelled' ? 'confirmed' : 'cancelled')}
                                  className="text-xs text-red-600 hover:text-red-800 font-light underline"
                                >
                                  {booking.status === 'cancelled' ? 'Restore' : 'Cancel'}
                                </button>
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </FadeInOnScroll>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

