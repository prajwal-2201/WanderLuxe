import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Contact Us</h1>
          <p className="text-lg text-slate-400">Have questions about our tour packages? We are here to help you plan your dream vacation.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Your Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Message</label>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              <button type="button" className="btn-primary w-full py-4 text-lg">Send Message</button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-card p-8 flex items-start gap-6">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <MapPin className="text-primary w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Our Office</h3>
                <p className="text-slate-400 leading-relaxed">123 Wanderlust Avenue<br/>Tech District, San Francisco<br/>CA 94107, USA</p>
              </div>
            </div>

            <div className="glass-card p-8 flex items-start gap-6">
              <div className="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                <Phone className="text-secondary w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Phone Number</h3>
                <p className="text-slate-400 leading-relaxed">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
              </div>
            </div>

            <div className="glass-card p-8 flex items-start gap-6">
              <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                <Mail className="text-green-400 w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Email Address</h3>
                <p className="text-slate-400 leading-relaxed">support@wanderluxe.com<br/>bookings@wanderluxe.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
