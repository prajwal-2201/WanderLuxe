import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, LogOut, Package, History, TrendingUp, DollarSign, Globe, ChevronRight, Heart, Star, MapPin, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../services/apiClient';
import toast from 'react-hot-toast';
import { formatDualCurrency } from '../utils/currencies';

const statusConfig = {
  CONFIRMED: { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
  CANCELLED: { color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' },
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [wishlistPackages, setWishlistPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'history' | 'wishlist'

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (user.role === 'ROLE_ADMIN') { navigate('/admin'); return; }
    fetchBookings();
    fetchWishlist();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await apiClient.get('/bookings/my-bookings');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
    setWishlistLoading(true);
    try {
      const wlRes = await apiClient.get('/wishlist/my-wishlist');
      setWishlist(wlRes.data);

      // Fetch full package details for each wishlist item
      const pkgDetailsPromises = wlRes.data.map(w => apiClient.get(`/packages/${w.packageId}`));
      const pkgResults = await Promise.allSettled(pkgDetailsPromises);
      const packages = pkgResults
        .filter(r => r.status === 'fulfilled')
        .map((r, i) => ({ ...r.value.data, wishlistId: wlRes.data[i]?.id }));
      setWishlistPackages(packages);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setWishlistLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (wishlistId, packageId) => {
    try {
      await apiClient.delete(`/wishlist/${wishlistId}`);
      setWishlist(wishlist.filter(w => w.id !== wishlistId));
      setWishlistPackages(wishlistPackages.filter(p => p.id !== packageId));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Could not remove from wishlist');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  if (!user) return null;

  const confirmed = bookings.filter(b => b.bookingStatus === 'CONFIRMED');
  const cancelled = bookings.filter(b => b.bookingStatus === 'CANCELLED');
  const totalSpent = confirmed.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  const stats = [
    { icon: Package, label: 'Total Trips', value: bookings.length, color: 'text-primary' },
    { icon: TrendingUp, label: 'Confirmed', value: confirmed.length, color: 'text-green-400' },
    { icon: DollarSign, label: 'Total Spent', value: `$${totalSpent.toLocaleString()}`, color: 'text-secondary' },
    { icon: Heart, label: 'Saved', value: wishlist.length, color: 'text-red-400' },
  ];

  const displayedBookings = activeTab === 'history' ? bookings : confirmed;

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-64 glass-card p-6 h-fit shrink-0"
        >
          <div className="text-center pb-6 border-b border-white/10 mb-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4 shadow-lg shadow-primary/20">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <h2 className="text-xl font-bold text-white">{user.name}</h2>
            <p className="text-slate-400 text-sm">{user.email}</p>
            <div className="mt-3 flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-green-400 font-medium">Active Member</span>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors w-full text-left ${activeTab === 'bookings' ? 'bg-primary/20 text-primary border border-primary/30' : 'hover:bg-white/5 text-slate-300'}`}
            >
              <Calendar className="w-5 h-5" /> My Bookings
              {confirmed.length > 0 && (
                <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">{confirmed.length}</span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors w-full text-left ${activeTab === 'history' ? 'bg-primary/20 text-primary border border-primary/30' : 'hover:bg-white/5 text-slate-300'}`}
            >
              <History className="w-5 h-5" /> Trip History
              {bookings.length > 0 && (
                <span className="ml-auto bg-white/10 text-slate-300 text-xs font-bold px-2 py-0.5 rounded-full">{bookings.length}</span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors w-full text-left ${activeTab === 'wishlist' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'hover:bg-white/5 text-slate-300'}`}
            >
              <Heart className="w-5 h-5" /> My Wishlist
              {wishlist.length > 0 && (
                <span className="ml-auto bg-red-500/30 text-red-400 text-xs font-bold px-2 py-0.5 rounded-full">{wishlist.length}</span>
              )}
            </button>

            <div className="border-t border-white/10 mt-2 pt-2">
              <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 text-slate-300 hover:text-red-400 font-medium transition-colors w-full text-left">
                <LogOut className="w-5 h-5 shrink-0" /> Logout
              </button>
            </div>
          </nav>
        </motion.div>

        {/* Main Content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1 space-y-6">

          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-4 rounded-2xl"
              >
                <stat.icon className={`w-6 h-6 ${stat.color} mb-3`} />
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-slate-400 text-xs mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div>
              <h1 className="text-2xl font-bold text-white mb-5">My Wishlist</h1>
              {wishlistLoading ? (
                <div className="text-center text-slate-400 py-12">Loading your saved trips...</div>
              ) : wishlistPackages.length === 0 ? (
                <div className="glass-card p-12 text-center flex flex-col items-center justify-center rounded-3xl border border-white/10">
                  <Heart className="w-16 h-16 text-slate-500 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No saved packages</h3>
                  <p className="text-slate-400 mb-6">Browse packages and tap the heart icon to save them here.</p>
                  <Link to="/packages" className="btn-primary">Discover Packages</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {wishlistPackages.map((pkg, i) => (
                    <motion.div
                      key={pkg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="glass-card rounded-2xl overflow-hidden flex flex-col border border-white/10 group"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10" />
                        <img
                          src={pkg.images?.[0] || 'https://images.unsplash.com/photo-1555400038-63f5ba517a47'}
                          alt={pkg.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <button
                          onClick={() => handleRemoveFromWishlist(pkg.wishlistId, pkg.id)}
                          className="absolute top-3 right-3 z-20 bg-background/60 backdrop-blur-md p-2 rounded-full hover:bg-red-500/30 transition-colors"
                          title="Remove from Wishlist"
                        >
                          <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                        </button>
                        <div className="absolute top-3 left-3 z-20 glass-card px-2 py-1 rounded-full flex items-center gap-1 border border-white/20">
                          <Star className="text-yellow-400 w-3 h-3 fill-yellow-400" />
                          <span className="text-xs font-bold">{pkg.rating || 4.5}</span>
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1 text-primary text-xs font-semibold uppercase tracking-wider mb-1">
                            <MapPin className="w-3 h-3" /> {pkg.destination}, {pkg.country}
                          </div>
                          <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-primary transition-colors">{pkg.title}</h3>
                          <div className="flex gap-3 text-xs text-slate-400 mb-4">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {pkg.duration} Days</span>
                            <span className="capitalize px-2 py-0.5 bg-white/10 rounded-full">{pkg.category}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-slate-400">Starting from</p>
                            <p className="text-lg font-bold text-primary">{formatDualCurrency(pkg.price, pkg.country)}</p>
                          </div>
                          <Link to={`/package/${pkg.id}`} className="btn-primary text-sm !px-4 !py-2">
                            View Details
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Bookings / History Tab */}
          {activeTab !== 'wishlist' && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h1 className="text-2xl font-bold text-white">
                  {activeTab === 'history' ? 'Trip History' : 'My Bookings'}
                </h1>
                {activeTab === 'history' && cancelled.length > 0 && (
                  <span className="text-xs text-slate-400">{cancelled.length} cancelled trip{cancelled.length > 1 ? 's' : ''}</span>
                )}
              </div>

              {loading ? (
                <div className="text-center text-slate-400 py-12">Loading your amazing trips...</div>
              ) : displayedBookings.length === 0 ? (
                <div className="glass-card p-12 text-center flex flex-col items-center justify-center rounded-3xl border border-white/10">
                  <Package className="w-16 h-16 text-slate-500 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">
                    {activeTab === 'history' ? 'No trip history yet' : 'No active bookings'}
                  </h3>
                  <p className="text-slate-400 mb-6">Start your journey and explore the world.</p>
                  <Link to="/packages" className="btn-primary">Explore Packages</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {displayedBookings.map((booking, i) => {
                    const status = statusConfig[booking.bookingStatus] || statusConfig.CONFIRMED;
                    return (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                        onClick={() => navigate(`/booking/${booking.id}`)}
                        className="glass-card p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer hover:bg-white/5 hover:border-primary/30 border border-transparent transition-all group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/30 transition-colors">
                            <Package className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">
                              Booking #{booking.id.substring(0, 8).toUpperCase()}
                            </h3>
                            <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> {booking.travelDate || 'Date TBD'}
                              </span>
                              <span>{booking.travelers || 1} traveler{booking.travelers > 1 ? 's' : ''}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-5 md:border-l md:border-white/10 md:pl-5">
                          <div>
                            <p className="text-xs text-slate-400 mb-1">Status</p>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${status.bg} ${status.color} border ${status.border}`}>
                              {booking.bookingStatus}
                            </span>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400 mb-1">Total</p>
                            <p className="text-lg font-bold text-white">${booking.totalPrice?.toLocaleString()}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-primary transition-colors ml-2 shrink-0" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
