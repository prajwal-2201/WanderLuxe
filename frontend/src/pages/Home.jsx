import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../services/apiClient';
import { formatDualCurrency } from '../utils/currencies';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredPackages, setFeaturedPackages] = useState([]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await apiClient.get('/packages');
        setFeaturedPackages(response.data.slice(0, 3));
      } catch (error) {
        console.error("Error fetching featured packages:", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[70vh] text-center gap-8">
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="heading-1 max-w-4xl"
        >
          Discover Your Next Great Adventure With Us
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-400 max-w-2xl"
        >
          Explore the world's most beautiful destinations. Curated premium tour packages built for unforgettable experiences.
        </motion.p>

        {/* Search Bar Glassmorphism */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-3 rounded-full flex items-center gap-3 w-full max-w-2xl mt-8"
        >
          <MapPin className="text-secondary w-5 h-5 shrink-0 ml-4" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search by country or destination..."
            className="bg-transparent border-none outline-none flex-1 text-white placeholder-slate-400 text-base"
          />
          <button
            onClick={handleSearch}
            className="btn-primary flex items-center gap-2 shrink-0 !rounded-full"
          >
            <Search className="w-4 h-4" /> Search
          </button>
        </motion.div>
      </div>

      {/* Featured Section placeholder */}
      <div className="max-w-7xl mx-auto mt-24">
        <h2 className="text-3xl font-bold mb-8">Popular Destinations</h2>
        
        {featuredPackages.length === 0 ? (
          <div className="text-center text-slate-400 py-12">Loading popular destinations...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPackages.map(pkg => (
              <div key={pkg.id} className="glass-card overflow-hidden group cursor-pointer flex flex-col">
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10"></div>
                  <img src={pkg.images && pkg.images.length > 0 ? pkg.images[0] : 'https://images.unsplash.com/photo-1555400038-63f5ba517a47'} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 relative z-20 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
                    <p className="text-sm text-slate-400">{pkg.duration} Days • {pkg.category}</p>
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-primary font-bold text-xl">{formatDualCurrency(pkg.price, pkg.country)}</span>
                    <Link to={`/package/${pkg.id}`} className="text-sm border border-white/20 hover:bg-white/10 px-3 py-1 rounded-full transition-colors text-white">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
