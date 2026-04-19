import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PlaneTakeoff, User, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Forces re-render on navigation

  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <nav className="fixed w-full z-50 glass-card rounded-none border-t-0 border-l-0 border-r-0 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <PlaneTakeoff className="w-8 h-8 text-primary group-hover:text-secondary transition-colors" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            WanderLuxe
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Home</Link>
          <Link to="/packages" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Packages</Link>
          <Link to="/about" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">About</Link>
          <Link to="/contact" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Contact</Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {token ? (
            <>
              <Link to={user?.role === 'ROLE_ADMIN' ? '/admin' : '/dashboard'} className="flex items-center gap-2 hover:text-primary transition-colors text-sm font-medium">
                <User className="w-4 h-4" /> {user?.role === 'ROLE_ADMIN' ? 'Admin Panel' : (user?.name || 'Dashboard')}
              </Link>
              <button onClick={handleLogout} className="btn-primary !px-4 !py-1.5 text-sm !bg-red-500/20 !border-red-500/30 !text-red-400 hover:!bg-red-500/30">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="flex items-center gap-2 hover:text-primary transition-colors">
                <LogIn className="w-4 h-4" /> Login
              </Link>
              <Link to="/register" className="btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full glass-card p-6 flex flex-col gap-4 mt-2"
          >
            <Link to="/" onClick={() => setIsOpen(false)} className="block py-2 border-b border-white/10">Home</Link>
            <Link to="/packages" onClick={() => setIsOpen(false)} className="block py-2 border-b border-white/10">Packages</Link>
            <div className="flex gap-4 pt-4">
              {token ? (
                <>
                  <Link to={user?.role === 'ROLE_ADMIN' ? '/admin' : '/dashboard'} className="flex-1 text-center py-2 border border-white/20 rounded-lg">
                    {user?.role === 'ROLE_ADMIN' ? 'Admin Panel' : 'Dashboard'}
                  </Link>
                  <button onClick={handleLogout} className="flex-1 text-center bg-red-500/20 text-red-400 border border-red-500/30 py-2 rounded-lg">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="flex-1 text-center py-2 border border-white/20 rounded-lg">Login</Link>
                  <Link to="/register" className="flex-1 text-center bg-primary text-white py-2 rounded-lg">Sign Up</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
