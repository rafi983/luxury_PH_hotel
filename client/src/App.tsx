import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Hero from './components/Hero/Hero';
import AboutSection from './components/Home/AboutSection';
import AmenitiesSection from './components/Home/AmenitiesSection';
import RoomsSection from './components/Home/RoomsSection';
import DiningSection from './components/Home/DiningSection';
import TestimonialsSection from './components/Home/TestimonialsSection';
import CTASection from './components/Home/CTASection';
import RoomsPage from './pages/RoomsPage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import DiningPage from './pages/DiningPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import NotFoundPage from './pages/NotFoundPage';

function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <AmenitiesSection />
      <RoomsSection />
      <DiningSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
