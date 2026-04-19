import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../services/apiClient';

const LoginContainer = ({ children, title, subtitle, isRegister }) => (
  <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80" 
        alt="Background" 
        className="w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
    </div>

    <motion.div 
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="glass-card w-full max-w-md p-8 relative z-10 border border-white/20 shadow-2xl overflow-hidden"
    >
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/30 rounded-full blur-[50px]"></div>
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/30 rounded-full blur-[50px]"></div>
      
      <div className="relative z-20">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
          <p className="text-slate-400 text-sm">{subtitle}</p>
        </div>
        {children}
        <div className="mt-6 text-center text-sm text-slate-400">
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <Link to={isRegister ? "/login" : "/register"} className="text-primary hover:text-secondary transition-colors font-medium">
            {isRegister ? "Sign In" : "Sign Up"}
          </Link>
        </div>
      </div>
    </motion.div>
  </div>
);

export const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await apiClient.post('/auth/login', formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      
      if (response.data.role === 'ROLE_ADMIN') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Invalid credentials.');
    }
  };

  return (
    <LoginContainer 
      title="Welcome Back" 
      subtitle="Sign in to continue your journey"
      isRegister={false}
    >
      <form className="flex flex-col gap-4" onSubmit={handleLogin}>
        {error && <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 text-sm">{error}</div>}
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Email Address" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-10 py-3 text-white outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Password" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-10 py-3 text-white outline-none focus:border-primary transition-colors"
          />
        </div>
        <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2 mt-4">
          Sign In <ArrowRight className="w-4 h-4"/>
        </button>
      </form>
    </LoginContainer>
  );
};

export const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiClient.post('/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    }
  };

  return (
    <LoginContainer 
      title="Join WanderLuxe" 
      subtitle="Create an account to start booking"
      isRegister={true}
    >
      <form className="flex flex-col gap-4" onSubmit={handleRegister}>
        {error && <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 text-sm">{error}</div>}
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Full Name" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-10 py-3 text-white outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Email Address" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-10 py-3 text-white outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-10 py-3 text-white outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Password" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-10 py-3 text-white outline-none focus:border-primary transition-colors"
          />
        </div>
        <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2 mt-4">
          Create Account <ArrowRight className="w-4 h-4"/>
        </button>
      </form>
    </LoginContainer>
  );
};
