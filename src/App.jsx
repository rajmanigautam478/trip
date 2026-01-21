import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Tours from './pages/Tours';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import AdminTours from './pages/admin/AdminTours';
import AdminBookings from './pages/admin/AdminBookings';
import AdminUsers from './pages/admin/AdminUsers';
import Checkout from './pages/Checkout';
import BookingSuccess from './pages/BookingSuccess';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import FAQ from './pages/FAQ';
import './styles/App.css';

import VendorLayout from './pages/vendor/VendorLayout';
import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorTours from './pages/vendor/VendorTours';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div className="font-sans antialiased flex flex-col min-h-screen">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<><Navbar /><main className="flex-grow"><Home /></main><Footer /></>} />
              <Route path="/destinations" element={<><Navbar /><main className="flex-grow"><Destinations /></main><Footer /></>} />
              <Route path="/tours" element={<><Navbar /><main className="flex-grow"><Tours /></main><Footer /></>} />
              <Route path="/about" element={<><Navbar /><main className="flex-grow"><About /></main><Footer /></>} />
              <Route path="/contact" element={<><Navbar /><main className="flex-grow"><Contact /></main><Footer /></>} />
              <Route path="/login" element={<><Navbar /><main className="flex-grow"><Login /></main><Footer /></>} />
              <Route path="/signup" element={<><Navbar /><main className="flex-grow"><Signup /></main><Footer /></>} />
              <Route path="/faq" element={<><Navbar /><main className="flex-grow"><FAQ /></main><Footer /></>} />
              <Route path="/checkout/:id" element={<><Navbar /><main className="flex-grow"><Checkout /></main><Footer /></>} />
              <Route path="/booking-success" element={<><Navbar /><main className="flex-grow"><BookingSuccess /></main><Footer /></>} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="tours" element={<AdminTours />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="users" element={<AdminUsers />} />
              </Route>

              {/* Vendor Routes */}
              <Route path="/vendor" element={<VendorLayout />}>
                <Route index element={<VendorDashboard />} />
                <Route path="my-tours" element={<VendorTours />} />
              </Route>
            </Routes>
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
