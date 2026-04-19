import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Star, Users, Clock, Search, Filter } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import apiClient from '../services/apiClient';
import { formatDualCurrency } from '../utils/currencies';
import toast from 'react-hot-toast';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

const Packages = () => {
  const { countryName } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q');
  const isSearchMode = !!searchQuery;

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const fetchPackages = async () => {
    setLoading(true);
    try {
      let response;

      if (isSearchMode) {
        // Search mode: use the search endpoint with optional category/maxPrice
        let url = `/packages?destination=${encodeURIComponent(searchQuery)}`;
        if (category) url += `&category=${encodeURIComponent(category)}`;
        if (maxPrice)  url += `&maxPrice=${encodeURIComponent(maxPrice)}`;
        response = await apiClient.get(url);

        // Fallback: if no destination match, try country-level (ignoring filters for fallback)
        if (response.data.length === 0 && !category && !maxPrice) {
          response = await apiClient.get(`/packages/country/${encodeURIComponent(searchQuery)}`);
        }
      } else if (countryName && !category && !maxPrice) {
        // Country browse with no filters — use efficient country endpoint
        response = await apiClient.get(`/packages/country/${encodeURIComponent(countryName)}`);
      } else if (countryName && (category || maxPrice)) {
        // Country with filters — use search endpoint with destination=countryName as proxy
        let url = `/packages?destination=${encodeURIComponent(countryName)}`;
        if (category) url += `&category=${encodeURIComponent(category)}`;
        if (maxPrice)  url += `&maxPrice=${encodeURIComponent(maxPrice)}`;
        response = await apiClient.get(url);
        // If destination search misses, broaden with country filter
        if (response.data.length === 0) {
          response = await apiClient.get(`/packages/country/${encodeURIComponent(countryName)}`);
        }
      } else {
        // Fallback: all packages, no country context
        let url = `/packages?`;
        if (category) url += `category=${encodeURIComponent(category)}&`;
        if (maxPrice)  url += `maxPrice=${encodeURIComponent(maxPrice)}`;
        response = await apiClient.get(url.replace(/[?&]$/, '').replace('?&', '?'));
      }

      setPackages(response.data);
    } catch (error) {
      console.error('Error fetching packages:', error);
      toast.error('Failed to load packages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, [countryName, searchQuery, isSearchMode, category, maxPrice]);

  return (
    <div className="pt-28 pb-20 px-6 min-h-screen relative overflow-hidden">
      {/* Dreamy Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Filters Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-64 shrink-0 glass-card p-6 rounded-2xl h-fit border border-white/20"
        >
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-white">Filters</h2>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-primary transition-colors appearance-none"
              >
                <option value="" className="bg-background text-white">All Categories</option>
                <option value="Adventure" className="bg-background text-white">Adventure</option>
                <option value="Relaxing" className="bg-background text-white">Relaxing</option>
                <option value="Cultural" className="bg-background text-white">Cultural</option>
                <option value="Wildlife" className="bg-background text-white">Wildlife</option>
                <option value="Luxury" className="bg-background text-white">Luxury</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Max Price (USD)</label>
              <div className="flex bg-white/5 border border-white/10 rounded-xl overflow-hidden focus-within:border-primary transition-colors">
                <span className="px-3 py-2.5 text-slate-400 bg-black/20">$</span>
                <input 
                  type="number" 
                  placeholder="2000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-transparent px-3 py-2.5 text-white outline-none"
                />
              </div>
            </div>

            <button 
              onClick={() => { setCategory(''); setMaxPrice(''); }}
              className="w-full py-2.5 px-4 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6"
          >
            <div>
              {isSearchMode ? (
                <>
                  <div className="flex items-center gap-3 mb-3">
                    <Search className="text-primary w-6 h-6" />
                    <span className="text-primary font-semibold uppercase tracking-widest text-sm">Search Results</span>
                  </div>
                  <h1 className="heading-1 !text-4xl mb-4">Results for "{searchQuery}"</h1>
                </>
              ) : countryName ? (
                <>
                  <h1 className="heading-1 !text-4xl mb-4">Destinations in {countryName}</h1>
                  <p className="text-slate-400">Browse through our hand-picked selection.</p>
                </>
              ) : (
                <>
                  <h1 className="heading-1 !text-4xl mb-4">All Packages</h1>
                  <p className="text-slate-400">Explore our global destinations.</p>
                </>
              )}
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <Link to="/packages" className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                Browse Countries
              </Link>
            </div>
          </motion.div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : packages.length === 0 ? (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center gap-4 border border-white/10">
              <Search className="w-16 h-16 text-slate-500" />
              <h3 className="text-xl font-bold text-white">
                No packages matched your criteria
              </h3>
              <p className="text-slate-400">Try adjusting your filters or search query.</p>
              <button onClick={() => { setCategory(''); setMaxPrice(''); }} className="btn-primary mt-2">Clear Filters</button>
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {packages.map((pkg) => (
                <motion.div 
                  key={pkg.id} 
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card overflow-hidden group flex flex-col border border-white/10"
                >
                  <div className="relative h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
                    <img 
                      src={pkg.images && pkg.images.length > 0 ? pkg.images[0] : 'https://images.unsplash.com/photo-1555400038-63f5ba517a47'} 
                      alt={pkg.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 z-20 glass-card px-3 py-1 rounded-full flex items-center gap-1 border border-white/20">
                      <Star className="text-yellow-400 w-4 h-4 fill-yellow-400" />
                      <span className="text-sm font-bold">{pkg.rating || 4.5}</span>
                    </div>
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 bg-primary/80 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-wider">
                        {pkg.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between relative z-20">
                    <div>
                      <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2 uppercase tracking-wider">
                        <MapPin className="w-4 h-4" /> {pkg.destination}, {pkg.country || countryName}
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors line-clamp-2">
                        {pkg.title}
                      </h3>
                      
                      <div className="flex gap-4 text-slate-400 text-sm mb-6">
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> {pkg.duration} Days</span>
                        <span className="flex items-center gap-1"><Users className="w-4 h-4"/> {pkg.availableSlots} Slots</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                      <div>
                        <span className="text-slate-400 text-xs uppercase tracking-wider">Starting from</span>
                        <p className="text-2xl font-bold text-white mt-1">{formatDualCurrency(pkg.price, pkg.country || countryName)}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      
                      <Link to={`/package/${pkg.id}`} className="btn-primary flex-1 text-center py-3 text-sm flex items-center justify-center gap-2">
                        View Details
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Packages;
