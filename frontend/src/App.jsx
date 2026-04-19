import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Countries from './pages/Countries';
import Packages from './pages/Packages';
import PackageDetails from './pages/PackageDetails';
import { Login, Register } from './pages/Auth';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import BookingConfirm from './pages/BookingConfirm';
import Payment from './pages/Payment';
import BookingDetail from './pages/BookingDetail';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background font-sans text-slate-100">
        <Toaster position="top-right" />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/packages" element={<Countries />} />
            <Route path="/country/:countryName" element={<Packages />} />
            <Route path="/search" element={<Packages />} />
            <Route path="/package/:id" element={<PackageDetails />} />
            <Route path="/booking/confirm/:id" element={<BookingConfirm />} />
            <Route path="/booking/payment" element={<Payment />} />
            <Route path="/booking/:bookingId" element={<BookingDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
