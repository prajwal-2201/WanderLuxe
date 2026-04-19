import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const COUNTRIES = [
  { name: "India", img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=800", tag: "Vast & Diverse" },
  { name: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800", tag: "Culture & Tech" },
  { name: "Switzerland", img: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=800", tag: "Alpine Dreams" },
  { name: "Greece", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800", tag: "Aegean Magic" },
  { name: "Maldives", img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800", tag: "Tropical Luxury" },
  { name: "Italy", img: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&q=80&w=800", tag: "Art & Romance" },
  { name: "France", img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800", tag: "Elegance & Wine" },
  { name: "Thailand", img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=800", tag: "Exotic Beaches" },
  { name: "New Zealand", img: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Milford_Sound_%28New_Zealand%29.JPG", tag: "Epic Valleys" },
  { name: "USA", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=800", tag: "Limitless Skies" },
  { name: "Australia", img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=800", tag: "Ocean Horizons" },
  { name: "Egypt", img: "https://upload.wikimedia.org/wikipedia/commons/9/96/Pyramids_of_the_Giza_Necropolis.jpg", tag: "Ancient History" },
  { name: "Brazil", img: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800", tag: "Vibrant Energy" },
  { name: "South Africa", img: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=800", tag: "Wild Safari" },
  { name: "Peru", img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=800", tag: "Inca Legends" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

const Countries = () => {
  return (
    <div className="pt-28 pb-20 px-6 min-h-screen relative overflow-hidden">
      {/* Dreamy Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="heading-1 !text-5xl mb-4">Explore by Country</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Choose your next destination. Endless possibilities and premium luxury curated perfectly for you.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {COUNTRIES.map((country) => (
            <motion.div key={country.name} variants={itemVariants} whileHover={{ scale: 1.05 }}>
              <Link to={`/country/${country.name}`} className="block relative h-72 rounded-3xl overflow-hidden group">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors z-10 duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                
                <img 
                  src={country.img} 
                  alt={country.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                
                <div className="absolute bottom-6 left-6 z-20">
                  <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg mb-3 inline-block">
                    {country.tag}
                  </span>
                  <h3 className="text-3xl font-bold text-white drop-shadow-md">{country.name}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Countries;
