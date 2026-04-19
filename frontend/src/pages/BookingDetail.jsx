import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, Clock, CheckCircle, XCircle, ArrowLeft, Star, CreditCard, Hash, Globe } from 'lucide-react';
import apiClient from '../services/apiClient';
import { formatDualCurrency } from '../utils/currencies';

const statusConfig = {
  CONFIRMED: { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30', icon: CheckCircle },
  CANCELLED: { color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30', icon: XCircle },
};

const BookingDetail = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    const fetchAll = async () => {
      try {
        // Fetch all user bookings and find this one
        const bookingsRes = await apiClient.get('/bookings/my-bookings');
        const found = bookingsRes.data.find(b => b.id === bookingId);
        if (!found) { navigate('/dashboard'); return; }
        setBooking(found);

        // Fetch associated package
        const pkgRes = await apiClient.get(`/packages/${found.packageId}`);
        setPkg(pkgRes.data);
      } catch (err) {
        console.error('Error loading booking detail:', err);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [bookingId, navigate]);

  if (loading) return <div className="pt-32 text-center text-slate-400 text-lg">Loading your trip details...</div>;
  if (!booking) return null;

  const status = statusConfig[booking.bookingStatus] || statusConfig.CONFIRMED;
  const StatusIcon = status.icon;

  return (
    <div className="pt-28 pb-20 px-6 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6">
            <ArrowLeft className="w-5 h-5" /> Back to Dashboard
          </button>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Trip Details</h1>
              <p className="text-slate-400 flex items-center gap-2">
                <Hash className="w-4 h-4" /> Booking ID: <span className="font-mono text-slate-300">{booking.id}</span>
              </p>
            </div>
            <span className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${status.bg} ${status.color} border ${status.border}`}>
              <StatusIcon className="w-4 h-4" /> {booking.bookingStatus}
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Package Image & Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-6">
            {pkg && (
              <div className="glass-card overflow-hidden rounded-3xl">
                <div className="relative h-56">
                  <img
                    src={pkg.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-5 left-6">
                    <div className="flex items-center gap-2 text-primary text-sm mb-1">
                      <MapPin className="w-4 h-4" /> {pkg.destination}, {pkg.country}
                    </div>
                    <h2 className="text-2xl font-bold text-white">{pkg.title}</h2>
                  </div>
                  {pkg.rating && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/40 backdrop-blur px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-white font-bold text-sm">{pkg.rating}</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-slate-300 leading-relaxed mb-5">{pkg.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-4 flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-slate-400">Duration</p>
                        <p className="font-bold text-white">{pkg.duration} Days</p>
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 flex items-center gap-3">
                      <Globe className="w-5 h-5 text-secondary" />
                      <div>
                        <p className="text-xs text-slate-400">Category</p>
                        <p className="font-bold text-white">{pkg.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Itinerary */}
            {pkg?.itinerary && pkg.itinerary.length > 0 && (
              <div className="glass-card p-6 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-5">Your Itinerary</h3>
                <div className="space-y-4">
                  {pkg.itinerary.map((day, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                          {idx + 1}
                        </div>
                        {idx !== pkg.itinerary.length - 1 && <div className="w-px flex-1 bg-white/10 mt-2" />}
                      </div>
                      <p className="pb-6 pt-1 text-slate-300 text-sm leading-relaxed">{day}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Booking Summary */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
            <div className="glass-card p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4">Booking Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> Travel Date</span>
                  <span className="font-semibold text-white">{booking.travelDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> Travelers</span>
                  <span className="font-semibold text-white">{booking.travelers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-2"><CreditCard className="w-4 h-4 text-primary" /> Payment</span>
                  <span className="font-semibold text-green-400">{booking.paymentStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Booked On</span>
                  <span className="font-semibold text-white text-right">
                    {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white">Total Paid</span>
                  <span className="font-bold text-primary text-lg">
                    {formatDualCurrency(booking.totalPrice, pkg?.country)}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="glass-card p-5 rounded-3xl space-y-3">
              <Link to="/packages" className="btn-primary w-full text-center block py-3 font-semibold">
                Book Another Trip
              </Link>
              <Link to="/dashboard" className="block text-center text-slate-400 hover:text-white transition-colors text-sm py-2">
                ← Back to Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetail;
