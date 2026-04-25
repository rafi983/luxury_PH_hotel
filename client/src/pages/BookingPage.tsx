import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { roomsApi, bookingsApi } from '../services/api';
import Spinner from '../components/Loading/Spinner';
import LazyImage from '../components/Image/LazyImage';
import FadeInOnScroll from '../components/Animation/FadeInOnScroll';

interface Room {
  id: string;
  name: string;
  type: string;
  size: string;
  guests: number;
  beds: string;
  price: number;
  image: string;
}

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roomId = searchParams.get('room');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Form state - all hooks must be at the top
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
    cardName: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [availabilityStatus, setAvailabilityStatus] = useState<{ available: boolean; message?: string } | null>(null);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);
        if (roomId) {
          const response = await roomsApi.getById(roomId);
          if (response.data.status === 'success') {
            const room = response.data.data.room;
            setSelectedRoom({
              id: room._id || room.id,
              name: room.name,
              type: room.type,
              size: room.size,
              guests: room.capacity || room.guests,
              beds: room.beds,
              price: room.price,
              image: room.images?.[0] || '',
            });
          }
        } else {
          const response = await roomsApi.getAll();
          if (response.data.status === 'success' && response.data.data.rooms.length > 0) {
            const room = response.data.data.rooms[0];
            setSelectedRoom({
              id: room._id || room.id,
              name: room.name,
              type: room.type,
              size: room.size,
              guests: room.capacity || room.guests,
              beds: room.beds,
              price: room.price,
              image: room.images?.[0] || '',
            });
          }
        }
      } catch (error) {
        console.error('Error fetching room:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [roomId]);

  if (!selectedRoom && !loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <FadeInOnScroll>
          <div className="text-center">
            <p className="text-gray-600 font-light mb-4">Room not found</p>
            <Link to="/rooms" className="text-black underline">
              Browse Available Rooms
            </Link>
          </div>
        </FadeInOnScroll>
      </div>
    );
  }

  if (loading || !selectedRoom) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <Spinner size="lg" />
      </div>
    );
  }

  // Calculate nights and total
  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const checkIn = new Date(formData.checkIn);
    const checkOut = new Date(formData.checkOut);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const nights = calculateNights();
  const subtotal = selectedRoom.price * nights;
  const tax = subtotal * 0.12; // 12% tax
  const serviceCharge = subtotal * 0.10; // 10% service charge
  const total = subtotal + tax + serviceCharge;

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  const minCheckOut = formData.checkIn || today;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }

    // Check availability when dates change
    if ((name === 'checkIn' || name === 'checkOut') && selectedRoom && value) {
      checkRoomAvailability();
    }
  };

  const checkRoomAvailability = async () => {
    if (!selectedRoom || !formData.checkIn || !formData.checkOut) {
      setAvailabilityStatus(null);
      return;
    }

    const checkInDate = new Date(formData.checkIn);
    const checkOutDate = new Date(formData.checkOut);

    if (checkOutDate <= checkInDate) {
      setAvailabilityStatus({ available: false, message: 'Check-out must be after check-in' });
      return;
    }

    try {
      setCheckingAvailability(true);
      const response = await bookingsApi.checkAvailability(
        selectedRoom.id,
        formData.checkIn,
        formData.checkOut
      );
      
      if (response.data.status === 'success') {
        setAvailabilityStatus({
          available: response.data.data.available,
          message: response.data.data.available
            ? 'Room is available for these dates'
            : 'Room is not available for these dates',
        });
      }
    } catch (error) {
      console.error('Error checking availability:', error);
      setAvailabilityStatus(null);
    } finally {
      setCheckingAvailability(false);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required';
    if (!formData.checkOut) newErrors.checkOut = 'Check-out date is required';
    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      if (checkOut <= checkIn) {
        newErrors.checkOut = 'Check-out must be after check-in';
      }
    }
    if (formData.adults < 1) newErrors.adults = 'At least 1 adult is required';
    if (formData.adults > selectedRoom.guests) {
      newErrors.adults = `Maximum ${selectedRoom.guests} guests for this room`;
    }
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      if (!formData.cardExpiry.trim()) newErrors.cardExpiry = 'Expiry date is required';
      if (!formData.cardCVC.trim()) newErrors.cardCVC = 'CVC is required';
      if (!formData.cardName.trim()) newErrors.cardName = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // API call
    try {
      await bookingsApi.create({
        roomId: selectedRoom.id,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: formData.adults + formData.children,
        guestInfo: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
        },
        paymentInfo: formData.paymentMethod === 'card' ? {
          cardNumber: formData.cardNumber,
          cardHolder: formData.cardName,
          expiryDate: formData.cardExpiry,
          cvv: formData.cardCVC,
        } : undefined,
        totalPrice: total,
      });

      setBookingComplete(true);
    } catch (error) {
      console.error('Booking error:', error);
      alert('There was an error processing your reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <FadeInOnScroll>
          <div className="max-w-2xl w-full text-center animate-scale-in">
            <div className="mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            <h1 className="text-4xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              Reservation Confirmed
            </h1>
            <p className="text-gray-600 text-lg font-light mb-8" style={{ lineHeight: '1.7' }}>
              Thank you for choosing Luxury PH Hotel. Your reservation has been confirmed and a confirmation email has been sent to {formData.email}.
            </p>
            <div className="bg-gray-50 p-6 mb-8 text-left">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-500 mb-1 font-light">Reservation ID</div>
                  <div className="text-black font-light">#BK{Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1 font-light">Room</div>
                  <div className="text-black font-light">{selectedRoom.name}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1 font-light">Check-in</div>
                  <div className="text-black font-light">{new Date(formData.checkIn).toLocaleDateString()}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1 font-light">Check-out</div>
                  <div className="text-black font-light">{new Date(formData.checkOut).toLocaleDateString()}</div>
                </div>
                <div className="col-span-2">
                  <div className="text-gray-500 mb-1 font-light">Total Amount</div>
                  <div className="text-2xl font-serif font-normal text-black">${total.toFixed(2)}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/rooms')}
                className="px-8 py-3 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 font-light text-sm tracking-wide uppercase"
                style={{ letterSpacing: '0.1em' }}
              >
                View More Rooms
              </button>
              <button
                onClick={() => navigate('/')}
                className="px-8 py-3 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase"
                style={{ letterSpacing: '0.1em' }}
              >
                Return Home
              </button>
            </div>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-black text-white py-16 px-6">
        <FadeInOnScroll>
          <div className="container mx-auto max-w-6xl">
            <div className="w-16 h-px bg-white/30 mb-6"></div>
            <h1 className="text-4xl sm:text-5xl font-serif font-normal mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              Complete Your Reservation
            </h1>
            <p className="text-white/70 text-lg font-light" style={{ lineHeight: '1.7' }}>
              Secure your stay at Luxury PH Hotel
            </p>
          </div>
        </FadeInOnScroll>
      </section>

      <div className="container mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Booking Form */}
          <FadeInOnScroll direction="right" className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Dates & Guests */}
              <section>
                <h2 className="text-2xl font-serif font-normal text-black mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Stay Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      min={today}
                      className={`w-full px-4 py-3 border ${
                        errors.checkIn ? 'border-red-300' : 'border-gray-300'
                      } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                    />
                    {errors.checkIn && <p className="text-red-500 text-sm mt-1">{errors.checkIn}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      min={minCheckOut}
                      className={`w-full px-4 py-3 border ${
                        errors.checkOut ? 'border-red-300' : 'border-gray-300'
                      } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                    />
                    {errors.checkOut && <p className="text-red-500 text-sm mt-1">{errors.checkOut}</p>}
                  </div>
                  {availabilityStatus && (
                    <div className="md:col-span-2">
                      {checkingAvailability ? (
                        <div className="flex items-center gap-2 text-gray-600 font-light">
                          <Spinner size="sm" />
                          <span>Checking availability...</span>
                        </div>
                      ) : (
                        <div
                          className={`px-4 py-3 border rounded ${
                            availabilityStatus.available
                              ? 'bg-green-50 border-green-200 text-green-700'
                              : 'bg-red-50 border-red-200 text-red-700'
                          }`}
                        >
                          <p className="font-light text-sm">{availabilityStatus.message}</p>
                        </div>
                      )}
                    </div>
                  )}
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      Adults
                    </label>
                    <input
                      type="number"
                      name="adults"
                      value={formData.adults}
                      onChange={handleChange}
                      min={1}
                      max={selectedRoom.guests}
                      className={`w-full px-4 py-3 border ${
                        errors.adults ? 'border-red-300' : 'border-gray-300'
                      } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                    />
                    {errors.adults && <p className="text-red-500 text-sm mt-1">{errors.adults}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      Children
                    </label>
                    <input
                      type="number"
                      name="children"
                      value={formData.children}
                      onChange={handleChange}
                      min={0}
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light"
                    />
                  </div>
                </div>
              </section>

              {/* Guest Information */}
              <section>
                <h2 className="text-2xl font-serif font-normal text-black mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Guest Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.firstName ? 'border-red-300' : 'border-gray-300'
                      } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                    />
                    {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.lastName ? 'border-red-300' : 'border-gray-300'
                      } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                    />
                    {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.email ? 'border-red-300' : 'border-gray-300'
                      } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.phone ? 'border-red-300' : 'border-gray-300'
                      } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>
                <div className="mt-6">
                  <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                    Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light resize-none"
                    placeholder="Any special requests or preferences..."
                  ></textarea>
                </div>
              </section>

              {/* Payment Information */}
              <section>
                <h2 className="text-2xl font-serif font-normal text-black mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Payment Information
                </h2>
                <div className="mb-6">
                  <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                    Payment Method
                  </label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light"
                  >
                    <option value="card">Credit/Debit Card</option>
                    <option value="paypal">PayPal</option>
                    <option value="bank">Bank Transfer</option>
                  </select>
                </div>

                {formData.paymentMethod === 'card' && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                        Cardholder Name *
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border ${
                          errors.cardName ? 'border-red-300' : 'border-gray-300'
                        } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                      />
                      {errors.cardName && <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                        Card Number *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className={`w-full px-4 py-3 border ${
                          errors.cardNumber ? 'border-red-300' : 'border-gray-300'
                        } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                      />
                      {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          maxLength={5}
                          className={`w-full px-4 py-3 border ${
                            errors.cardExpiry ? 'border-red-300' : 'border-gray-300'
                          } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                        />
                        {errors.cardExpiry && <p className="text-red-500 text-sm mt-1">{errors.cardExpiry}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                          CVC *
                        </label>
                        <input
                          type="text"
                          name="cardCVC"
                          value={formData.cardCVC}
                          onChange={handleChange}
                          placeholder="123"
                          maxLength={4}
                          className={`w-full px-4 py-3 border ${
                            errors.cardCVC ? 'border-red-300' : 'border-gray-300'
                          } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
                        />
                        {errors.cardCVC && <p className="text-red-500 text-sm mt-1">{errors.cardCVC}</p>}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ letterSpacing: '0.1em' }}
              >
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" className="" />
                    Processing...
                  </>
                ) : (
                  'Confirm Reservation'
                )}
              </button>
            </form>
          </FadeInOnScroll>

          {/* Booking Summary */}
          <FadeInOnScroll direction="left" delay={200} className="lg:col-span-1">
            <div className="sticky top-6">
              {/* Room Card */}
              <div className="border border-gray-200 mb-6 transition-all duration-300 hover:shadow-lg">
                <div className="relative h-48 bg-black overflow-hidden">
                  <LazyImage
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-2">
                    <h3 className="text-xl font-serif font-normal text-black tracking-wide" style={{ letterSpacing: '0.02em' }}>
                      {selectedRoom.name}
                    </h3>
                    <p className="text-sm text-gray-500 font-light">{selectedRoom.type}</p>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1 font-light">
                    <div>{selectedRoom.size}</div>
                    <div>{selectedRoom.beds}</div>
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              <div className="border border-gray-200 p-6">
                <h3 className="text-xl font-serif font-normal text-black mb-6 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Booking Summary
                </h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 font-light">
                      ${selectedRoom.price} × {nights} {nights === 1 ? 'night' : 'nights'}
                    </span>
                    <span className="text-black font-light">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 font-light">Tax (12%)</span>
                    <span className="text-black font-light">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 font-light">Service Charge (10%)</span>
                    <span className="text-black font-light">${serviceCharge.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4 flex justify-between">
                    <span className="text-lg font-serif font-normal text-black tracking-wide" style={{ letterSpacing: '0.02em' }}>
                      Total
                    </span>
                    <span className="text-2xl font-serif font-normal text-black">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {formData.checkIn && formData.checkOut && (
                  <div className="pt-6 border-t border-gray-200 text-sm text-gray-600 space-y-2 font-light">
                    <div className="flex justify-between">
                      <span>Check-in</span>
                      <span>{new Date(formData.checkIn).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Check-out</span>
                      <span>{new Date(formData.checkOut).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration</span>
                      <span>{nights} {nights === 1 ? 'night' : 'nights'}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 text-xs text-gray-500 font-light leading-relaxed" style={{ lineHeight: '1.7' }}>
                <p>
                  By confirming this reservation, you agree to our terms and conditions. 
                  Cancellation policies apply.
                </p>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

