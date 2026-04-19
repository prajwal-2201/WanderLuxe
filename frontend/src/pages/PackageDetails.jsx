import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Clock, Users, Shield, ChevronRight, Heart, MessageSquare } from 'lucide-react';
import apiClient from '../services/apiClient';
import { formatDualCurrency } from '../utils/currencies';
import toast from 'react-hot-toast';

const PackageDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Wishlist Handling
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [wishlistId, setWishlistId] = useState(null);

  // Review Handling
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchPackageDetails = async () => {
      // 1. Fetch package first — this is critical, must not fail silently
      try {
        const pkgRes = await apiClient.get(`/packages/${id}`);
        setPkg(pkgRes.data);
      } catch (error) {
        console.error("Error fetching package details:", error);
        setLoading(false);
        return; // stop here — package not found
      }

      // 2. Fetch reviews separately — non-critical, failure is OK
      try {
        const revRes = await apiClient.get(`/reviews/package/${id}`);
        setReviews(revRes.data);
      } catch (error) {
        console.warn("Could not load reviews:", error);
      }

      // 3. Check wishlist if logged in — non-critical, failure is OK
      if (token) {
        try {
          const wlRes = await apiClient.get('/wishlist/my-wishlist');
          const found = wlRes.data.find(w => w.packageId === id);
          if (found) {
            setIsInWishlist(true);
            setWishlistId(found.id);
          }
        } catch (error) {
          console.warn("Could not load wishlist status:", error);
        }
      }

      setLoading(false);
    };
    fetchPackageDetails();
  }, [id, token]);


  const handleBookNow = () => {
    if (!token) { toast.error('Please log in first to book a trip!'); navigate('/login'); return; }
    navigate(`/booking/confirm/${pkg.id}`);
  };

  const toggleWishlist = async () => {
    if (!token) { toast.error('Please log in to save to your wishlist!'); return; }
    try {
      if (isInWishlist && wishlistId) {
        await apiClient.delete(`/wishlist/${wishlistId}`);
        setIsInWishlist(false);
        setWishlistId(null);
        toast.success('Removed from wishlist');
      } else {
        const res = await apiClient.post('/wishlist', { packageId: id });
        setIsInWishlist(true);
        setWishlistId(res.data.id);
        toast.success('Saved to wishlist');
      }
    } catch (error) {
      toast.error('Could not update wishlist');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!token) { toast.error('Please log in to leave a review!'); return; }
    if (!reviewForm.comment.trim()) { toast.error('Please enter a comment'); return; }

    try {
      const res = await apiClient.post('/reviews', { 
        packageId: id, 
        rating: reviewForm.rating, 
        comment: reviewForm.comment 
      });
      setReviews([res.data, ...reviews]);
      setReviewForm({ rating: 5, comment: '' });
      toast.success('Review submitted successfully!');
    } catch (error) {
      toast.error('Failed to submit review');
    }
  };

  if (loading) {
    return <div className="pt-32 pb-20 px-6 text-center text-slate-400">Loading your adventure...</div>;
  }

  if (!pkg) {
    return <div className="pt-32 pb-20 px-6 text-center text-red-400">Package not found.</div>;
  }

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-3xl overflow-hidden h-[400px] relative group border border-white/10">
              <img src={pkg.images && pkg.images.length > 0 ? pkg.images[0] : 'https://images.unsplash.com/photo-1537996191371-586c13137d17'} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <button 
                onClick={toggleWishlist}
                className="absolute top-4 right-4 z-20 bg-background/50 backdrop-blur-md p-3 rounded-full border border-white/20 hover:bg-background/80 transition-colors"
                title={isInWishlist ? "Remove from Wishlist" : "Save to Wishlist"}
              >
                <Heart className={`w-6 h-6 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-white'}`} />
              </button>
            </div>

            <div className="glass-card p-8 border border-white/10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 text-primary font-medium mb-2 uppercase tracking-wide text-sm">
                    <MapPin className="w-4 h-4" /> {pkg.destination}, {pkg.country}
                  </div>
                  <h1 className="text-4xl font-bold text-white mb-4 leading-tight">{pkg.title}</h1>
                </div>
                <div className="flex items-center gap-2 bg-yellow-400/10 text-yellow-500 px-4 py-2 rounded-full font-bold border border-yellow-400/20">
                  <Star className="w-5 h-5 fill-yellow-500" /> {pkg.rating || 4.5}
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed mb-8 text-lg">{pkg.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm text-slate-400">Duration</p>
                  <p className="font-bold text-white">{pkg.duration} Days</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
                  <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm text-slate-400">Available</p>
                  <p className="font-bold text-white">{pkg.availableSlots} Slots</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white mb-4">Tour Itinerary</h2>
              <div className="space-y-4 mb-10 border-b border-white/10 pb-8">
                {pkg.itinerary && pkg.itinerary.map((day, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                      {idx !== pkg.itinerary.length - 1 && <div className="w-[1px] h-full bg-white/20 mt-2"></div>}
                    </div>
                    <div className="pb-6 pt-1 text-slate-300">
                      {day}
                    </div>
                  </div>
                ))}
              </div>

              {/* REVIEWS SECTION */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-primary" /> Reviews ({reviews.length})
                  </h2>
                </div>

                {token && user && user.role === 'ROLE_USER' && (
                  <form onSubmit={handleReviewSubmit} className="mb-8 bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Leave a Review</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-slate-300">Rating:</span>
                      <select 
                        value={reviewForm.rating} 
                        onChange={(e) => setReviewForm({...reviewForm, rating: parseInt(e.target.value)})}
                        className="bg-background border border-white/10 rounded-lg px-2 py-1 text-white outline-none"
                      >
                        <option value="5">5 - Excellent</option>
                        <option value="4">4 - Very Good</option>
                        <option value="3">3 - Average</option>
                        <option value="2">2 - Poor</option>
                        <option value="1">1 - Terrible</option>
                      </select>
                    </div>
                    <textarea 
                      required
                      placeholder="Share your experience..." 
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                      className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary h-24 mb-4"
                    />
                    <button type="submit" className="btn-primary">Submit Review</button>
                  </form>
                )}

                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <p className="text-slate-400">No reviews yet. Be the first to share your experience!</p>
                  ) : (
                    reviews.map((r) => (
                      <div key={r.id} className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < r.rating ? 'fill-yellow-500 text-yellow-500' : 'text-slate-600'}`} />
                            ))}
                          </div>
                          <span className="text-xs text-slate-500">{new Date(r.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-slate-300">{r.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 rounded-3xl sticky top-28 space-y-5 border border-white/10">
              <div className="pb-4 border-b border-white/10">
                <span className="text-slate-400 text-sm">Price per person</span>
                <div className="text-3xl font-bold text-primary mt-1">{formatDualCurrency(pkg.price, pkg.country)}</div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Duration</span>
                  <span className="font-semibold text-white">{pkg.duration} Days</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> Slots Left</span>
                  <span className="font-semibold text-white">{pkg.availableSlots}</span>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                className="btn-primary w-full py-4 text-base font-bold flex items-center justify-center gap-2"
              >
                Book This Trip <ChevronRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-slate-500 text-xs text-center border-t border-white/10 pt-4">
                <Shield className="w-4 h-4 text-green-400 shrink-0" />
                <span>Free cancellation within 24 hours. No hidden fees.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PackageDetails;
