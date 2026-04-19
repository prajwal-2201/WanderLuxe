import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-24 pb-20 px-6 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About WanderLuxe</h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Founded with a passion for exploration and a commitment to delivering premium travel experiences, WanderLuxe has grown into a leading travel agency trusted by thousands of adventurers worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl overflow-hidden h-[400px]"
          >
            <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80" alt="About Us" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              We believe that travel is more than just visiting places; it's about forming connections, understanding cultures, and creating memories that last a lifetime. Our mission is to seamlessly connect you with the world's most luxurious and breathtaking destinations.
            </p>
            <p className="text-slate-400 leading-relaxed text-lg">
              Every detail is meticulously planned to ensure your journey is flawless from start to finish.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="glass-card p-8">
            <h3 className="text-4xl font-bold text-primary mb-2">5K+</h3>
            <p className="text-slate-300 font-medium">Happy Travelers</p>
          </div>
          <div className="glass-card p-8">
            <h3 className="text-4xl font-bold text-primary mb-2">150+</h3>
            <p className="text-slate-300 font-medium">Destinations</p>
          </div>
          <div className="glass-card p-8">
            <h3 className="text-4xl font-bold text-primary mb-2">12</h3>
            <p className="text-slate-300 font-medium">Years Experience</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default About;
