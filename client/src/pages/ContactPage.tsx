import { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-black text-white py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="w-16 h-px bg-white/30 mb-6"></div>
          <h1 className="text-4xl sm:text-5xl font-serif font-normal mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
            Contact Us
          </h1>
          <p className="text-white/70 text-lg font-light" style={{ lineHeight: '1.7' }}>
            We're here to assist you with any inquiries or reservations
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-serif font-normal text-black mb-8 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              Send us a Message
            </h2>
            
            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700">
                Thank you for your message. We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                  Subject *
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light"
                >
                  <option value="">Select a subject</option>
                  <option value="reservation">Reservation Inquiry</option>
                  <option value="event">Event Planning</option>
                  <option value="general">General Inquiry</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-300 font-light resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ letterSpacing: '0.1em' }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-serif font-normal text-black mb-8 tracking-wide" style={{ letterSpacing: '0.02em' }}>
              Get in Touch
            </h2>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-lg font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Address
                </h3>
                <p className="text-gray-600 font-light leading-relaxed" style={{ lineHeight: '1.8' }}>
                  123 Ayala Avenue<br />
                  Makati, Metro Manila<br />
                  Philippines 1226
                </p>
              </div>

              <div>
                <h3 className="text-lg font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Phone
                </h3>
                <p className="text-gray-600 font-light">
                  <a href="tel:+6321234567" className="hover:text-black transition-colors duration-300">
                    +63 2 1234 5678
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-lg font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Email
                </h3>
                <p className="text-gray-600 font-light">
                  <a href="mailto:info@luxuryphhotel.com" className="hover:text-black transition-colors duration-300">
                    info@luxuryphhotel.com
                  </a>
                </p>
                <p className="text-gray-600 font-light mt-2">
                  <a href="mailto:reservations@luxuryphhotel.com" className="hover:text-black transition-colors duration-300">
                    reservations@luxuryphhotel.com
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-lg font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
                  Business Hours
                </h3>
                <div className="text-gray-600 font-light space-y-1" style={{ lineHeight: '1.8' }}>
                  <p>Monday - Friday: 8:00 AM - 10:00 PM</p>
                  <p>Saturday - Sunday: 9:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 h-64 flex items-center justify-center">
              <p className="text-gray-500 font-light">Map Location Coming Soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

