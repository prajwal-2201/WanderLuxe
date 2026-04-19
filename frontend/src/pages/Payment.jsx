import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Lock, CheckCircle, ChevronRight, MapPin, Clock, Users, Shield } from 'lucide-react';
import apiClient from '../services/apiClient';
import { formatDualCurrency } from '../utils/currencies';

const formatCardNumber = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
const formatExpiry = (val) => { const v = val.replace(/\D/g, '').slice(0, 4); return v.length >= 3 ? v.slice(0, 2) + '/' + v.slice(2) : v; };
const formatCVV = (val) => val.replace(/\D/g, '').slice(0, 3);

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [flipped, setFlipped] = useState(false);
  const [step, setStep] = useState('form'); // 'form' | 'processing' | 'success'
  const [errors, setErrors] = useState({});

  if (!bookingData) { navigate('/'); return null; }

  const validate = () => {
    const e = {};
    if (card.number.replace(/\s/g, '').length < 16) e.number = 'Enter a valid 16-digit card number';
    if (!card.name.trim()) e.name = 'Enter name as on card';
    if (card.expiry.length < 5) e.expiry = 'Enter valid expiry MM/YY';
    if (card.cvv.length < 3) e.cvv = 'Enter 3-digit CVV';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = async () => {
    if (!validate()) return;
    setStep('processing');
    // Simulate payment processing with realism
    await new Promise(r => setTimeout(r, 3000));
    try {
      // Fix: parse date without timezone shift by appending local noon time
      const travelDate = new Date(bookingData.travelDate + 'T12:00:00');
      await apiClient.post('/bookings', {
        packageId: bookingData.packageId,
        travelDate: bookingData.travelDate,         // LocalDate: "yyyy-MM-dd"
        travelers: bookingData.travelers,            // Integer
        totalPrice: bookingData.totalPrice,
        bookingStatus: 'CONFIRMED',
        paymentStatus: 'COMPLETED'
      });
      setStep('success');
      await new Promise(r => setTimeout(r, 2500));
      navigate('/dashboard');
    } catch (err) {
      console.error('Booking API error:', err.response?.data || err.message);
      setStep('form');
      setErrors({ submit: err.response?.data?.error || `Booking failed (${err.response?.status || 'Network error'}). Check console for details.` });
    }
  };

  // Card brand detection
  const getCardBrand = () => {
    const n = card.number.replace(/\s/g, '');
    if (n.startsWith('4')) return 'VISA';
    if (n.startsWith('5')) return 'MASTERCARD';
    if (n.startsWith('3')) return 'AMEX';
    return 'CARD';
  };

  const maskedNumber = card.number || '•••• •••• •••• ••••';

  return (
    <div className="pt-28 pb-20 px-6 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[150px]" />
      </div>

      <AnimatePresence mode="wait">
        {/* SUCCESS SCREEN */}
        {step === 'success' && (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}>
              <CheckCircle className="w-28 h-28 text-green-400" />
            </motion.div>
            <h2 className="text-4xl font-bold text-white">Booking Confirmed! 🎉</h2>
            <p className="text-slate-400 text-lg">Your adventure to <span className="text-primary font-semibold">{bookingData.destination}</span> is locked in!</p>
            <p className="text-slate-500 text-sm">Redirecting to your dashboard...</p>
          </motion.div>
        )}

        {/* PROCESSING SCREEN */}
        {step === 'processing' && (
          <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center min-h-[60vh] gap-8 text-center">
            <div className="relative w-24 h-24">
              <motion.div className="absolute inset-0 rounded-full border-4 border-primary/20" />
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              />
              <CreditCard className="absolute inset-0 m-auto w-10 h-10 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Processing Payment...</h2>
              <p className="text-slate-400">Securely charging your card. Please don't close this page.</p>
            </div>
            <div className="flex gap-2 mt-2">
              {['Verifying card', 'Authorizing', 'Confirming booking'].map((s, i) => (
                <motion.div key={s} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.9 }} className="text-xs text-slate-500 bg-white/5 px-3 py-1 rounded-full border border-white/10 flex items-center gap-1">
                  <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.5 }} className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {s}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* PAYMENT FORM */}
        {step === 'form' && (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto">
            {/* Step indicator */}
            <div className="flex items-center gap-3 mb-10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/30 text-primary border border-primary flex items-center justify-center font-bold text-sm">✓</div>
                <span className="text-slate-400">Confirm Trip</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">2</div>
                <span className="text-white font-semibold">Payment</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 text-slate-400 flex items-center justify-center font-bold text-sm">3</div>
                <span className="text-slate-400">Confirmed!</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Left: Card Form */}
              <div className="lg:col-span-3 space-y-6">
                {/* 3D Credit Card Visual */}
                <div className="flex justify-center mb-2" style={{ perspective: 1000 }}>
                  <motion.div
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                    style={{ transformStyle: 'preserve-3d', width: 340, height: 200, position: 'relative' }}
                  >
                    {/* Front */}
                    <div style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)', backfaceVisibility: 'hidden', position: 'absolute', inset: 0, borderRadius: '1rem', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div className="flex justify-between items-start">
                        <div className="w-10 h-8 rounded-md bg-yellow-400/80" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,.1) 2px, rgba(0,0,0,.1) 4px)' }} />
                        <span className="text-white font-bold text-sm tracking-widest opacity-90">{getCardBrand()}</span>
                      </div>
                      <div>
                        <p className="text-white font-mono text-xl tracking-widest mb-3">{maskedNumber}</p>
                        <div className="flex justify-between">
                          <div>
                            <p className="text-white/50 text-xs">Card Holder</p>
                            <p className="text-white font-semibold text-sm">{card.name || 'YOUR NAME'}</p>
                          </div>
                          <div>
                            <p className="text-white/50 text-xs">Expires</p>
                            <p className="text-white font-semibold text-sm">{card.expiry || 'MM/YY'}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Back */}
                    <div style={{ background: 'linear-gradient(135deg, #4c1d95 0%, #1e3a8a 100%)', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', position: 'absolute', inset: 0, borderRadius: '1rem', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <div className="bg-black/50 h-12 w-full mb-4" />
                      <div className="px-6 flex items-center justify-end gap-4">
                        <div className="flex-1 h-10 bg-white/80 rounded" />
                        <div className="bg-white/20 rounded px-4 py-2">
                          <p className="text-white/60 text-xs text-center mb-1">CVV</p>
                          <p className="text-white font-mono font-bold text-lg">{card.cvv || '•••'}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Form Fields */}
                <div className="glass-card p-6 rounded-3xl space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Lock className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-400">All data is encrypted & secure</span>
                  </div>

                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Card Number</label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                      <input
                        type="text" inputMode="numeric" placeholder="1234 5678 9012 3456"
                        value={card.number}
                        onChange={e => setCard(c => ({ ...c, number: formatCardNumber(e.target.value) }))}
                        className={`w-full bg-white/5 border ${errors.number ? 'border-red-500' : 'border-white/10'} rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-primary transition-colors font-mono tracking-widest`}
                      />
                    </div>
                    {errors.number && <p className="text-red-400 text-xs mt-1">{errors.number}</p>}
                  </div>

                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Name on Card</label>
                    <input
                      type="text" placeholder="John Travolta"
                      value={card.name}
                      onChange={e => setCard(c => ({ ...c, name: e.target.value.toUpperCase() }))}
                      className={`w-full bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors uppercase tracking-wider`}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Expiry</label>
                      <input
                        type="text" placeholder="MM/YY" inputMode="numeric"
                        value={card.expiry}
                        onFocus={() => setFlipped(false)}
                        onChange={e => setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) }))}
                        className={`w-full bg-white/5 border ${errors.expiry ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors font-mono`}
                      />
                      {errors.expiry && <p className="text-red-400 text-xs mt-1">{errors.expiry}</p>}
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">CVV</label>
                      <input
                        type="password" placeholder="•••" inputMode="numeric"
                        value={card.cvv}
                        onFocus={() => setFlipped(true)}
                        onBlur={() => setFlipped(false)}
                        onChange={e => setCard(c => ({ ...c, cvv: formatCVV(e.target.value) }))}
                        className={`w-full bg-white/5 border ${errors.cvv ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors font-mono`}
                      />
                      {errors.cvv && <p className="text-red-400 text-xs mt-1">{errors.cvv}</p>}
                    </div>
                  </div>

                  {errors.submit && <p className="text-red-400 text-sm bg-red-500/10 px-4 py-2 rounded-xl border border-red-500/20">{errors.submit}</p>}

                  {/* Pay Button */}
                  <button onClick={handlePay} className="btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-3 mt-2">
                    <Lock className="w-5 h-5" />
                    Pay {formatDualCurrency(bookingData.totalPrice, bookingData.country)}
                  </button>

                  <div className="flex items-center justify-center gap-4 mt-2 opacity-50">
                    {['VISA', 'MASTERCARD', 'AMEX', 'RUPAY'].map(b => (
                      <span key={b} className="text-xs font-bold text-slate-300 border border-white/10 px-2 py-0.5 rounded">{b}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Order Summary */}
              <div className="lg:col-span-2">
                <div className="glass-card p-6 rounded-3xl sticky top-28 space-y-5">
                  <h3 className="font-bold text-white text-lg border-b border-white/10 pb-4">Order Summary</h3>

                  {bookingData.packageImage && (
                    <img src={bookingData.packageImage} alt={bookingData.packageTitle} className="w-full h-32 object-cover rounded-2xl" />
                  )}

                  <div>
                    <p className="font-bold text-white">{bookingData.packageTitle}</p>
                    <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                      <MapPin className="w-3 h-3" /> {bookingData.destination}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-slate-300">
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Duration</span>
                      <span className="font-medium text-white">{bookingData.duration} Days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Travelers</span>
                      <span className="font-medium text-white">{bookingData.travelers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Travel Date</span>
                      <span className="font-medium text-white">{new Date(bookingData.travelDate + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white">Total</span>
                      <span className="font-bold text-primary text-lg">{formatDualCurrency(bookingData.totalPrice, bookingData.country)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 bg-green-500/5 border border-green-500/20 rounded-xl px-3 py-2">
                    <Shield className="w-4 h-4 text-green-400 shrink-0" />
                    <span>100% money-back guarantee if your trip is cancelled</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Payment;
