import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, Clock, Shield, ChevronRight, Star } from 'lucide-react';
import apiClient from '../services/apiClient';
import { formatDualCurrency } from '../utils/currencies';

const BookingConfirm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    apiClient.get(`/packages/${id}`)
      .then(r => setPkg(r.data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleProceed = () => {
    if (!date) { setError('Please select a travel date to continue.'); return; }
    setError('');
    navigate('/booking/payment', {
      state: {
        packageId: pkg.id,
        packageTitle: pkg.title,
        packageImage: pkg.images?.[0],
        destination: pkg.destination,
        country: pkg.country,
        duration: pkg.duration,
        pricePerPerson: pkg.price,
        travelers: parseInt(travelers),
        totalPrice: pkg.price * parseInt(travelers),
        travelDate: date,
      }
    });
  };

  if (loading) return <div className="pt-32 text-center text-slate-400">Loading your trip details...</div>;
  if (!pkg) return null;

  const totalPrice = pkg.price * travelers;

  return (
    <div className="pt-28 pb-20 px-6 min-h-screen relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[150px]" />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Step indicator */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 mb-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">1</div>
            <span className="text-white font-semibold">Confirm Trip</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 text-slate-400 flex items-center justify-center font-bold text-sm">2</div>
            <span className="text-slate-400">Payment</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 text-slate-400 flex items-center justify-center font-bold text-sm">3</div>
            <span className="text-slate-400">Confirmed!</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Trip Overview */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-3 space-y-6">
            <div className="glass-card overflow-hidden rounded-3xl">
              <div className="relative h-64">
                <img src={pkg.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'} alt={pkg.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-5 left-6">
                  <div className="flex items-center gap-2 text-primary text-sm font-medium mb-1">
                    <MapPin className="w-4 h-4" /> {pkg.destination}, {pkg.country}
                  </div>
                  <h2 className="text-2xl font-bold text-white">{pkg.title}</h2>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold text-white">{pkg.rating || 4.5}</span>
                </div>
              </div>
              <div className="p-6 flex gap-6">
                <div className="flex items-center gap-2 text-slate-300">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{pkg.duration} Days</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Users className="w-5 h-5 text-primary" />
                  <span>{pkg.availableSlots} Slots Available</span>
                </div>
              </div>
            </div>

            {/* Selections */}
            <div className="glass-card p-6 rounded-3xl space-y-5">
              <h3 className="text-lg font-bold text-white">Your Travel Details</h3>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Travel Date *</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => { setDate(e.target.value); setError(''); }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-primary transition-colors [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Number of Travelers</label>
                <div className="flex items-center gap-4">
                  <button onClick={() => setTravelers(t => Math.max(1, t - 1))} className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary/30 text-white font-bold text-xl transition-colors flex items-center justify-center">−</button>
                  <span className="text-2xl font-bold text-white w-8 text-center">{travelers}</span>
                  <button onClick={() => setTravelers(t => Math.min(pkg.availableSlots || 10, t + 1))} className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary/30 text-white font-bold text-xl transition-colors flex items-center justify-center">+</button>
                  <span className="text-slate-400 text-sm ml-2">traveler{travelers > 1 ? 's' : ''}</span>
                </div>
              </div>

              {error && <p className="text-red-400 text-sm font-medium bg-red-500/10 px-4 py-2 rounded-xl border border-red-500/20">{error}</p>}
            </div>
          </motion.div>

          {/* Right: Price Summary */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
            <div className="glass-card p-6 rounded-3xl sticky top-28 space-y-5">
              <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4">Price Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Price per person</span>
                  <span className="font-medium text-white">{formatDualCurrency(pkg.price, pkg.country)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Travelers</span>
                  <span className="font-medium text-white">× {travelers}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Taxes & fees</span>
                  <span className="text-green-400 font-medium">Included</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white text-lg">Total</span>
                  <span className="font-bold text-primary text-xl">{formatDualCurrency(totalPrice, pkg.country)}</span>
                </div>
                <p className="text-xs text-slate-500">All prices include applicable taxes</p>
              </div>

              <button onClick={handleProceed} className="btn-primary w-full py-4 text-base font-bold flex items-center justify-center gap-2">
                Proceed to Payment <ChevronRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-slate-400 text-xs mt-2">
                <Shield className="w-4 h-4 text-green-400" />
                <span>Secure & encrypted payment</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirm;
