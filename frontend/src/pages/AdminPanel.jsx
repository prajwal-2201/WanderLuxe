import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Package, Calendar, TrendingUp, Edit, Trash2, Plus, X, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../services/apiClient';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [editPackageId, setEditPackageId] = useState(null);
  const [packageForm, setPackageForm] = useState({
    title: '', destination: '', country: '', description: '', price: '',
    duration: '', category: '', rating: 5.0, images: '', itinerary: '',
    hotelDetails: '', transportDetails: '', availableSlots: ''
  });

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  useEffect(() => {
    if (!user || user.role !== 'ROLE_ADMIN') {
      navigate('/dashboard');
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, bookingsRes, packagesRes] = await Promise.all([
        apiClient.get('/users'),
        apiClient.get('/bookings'),
        apiClient.get('/packages')
      ]);
      setUsers(usersRes.data);
      setBookings(bookingsRes.data);
      setPackages(packagesRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await apiClient.put(`/bookings/${id}/status`, { status });
      setBookings(bookings.map(b => b.id === id ? { ...b, bookingStatus: status } : b));
      toast.success(`Booking status updated to ${status}`);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDeletePackage = async (id) => {
    if (window.confirm("Are you sure you want to delete this package?")) {
      try {
        await apiClient.delete(`/packages/${id}`);
        setPackages(packages.filter(p => p.id !== id));
        toast.success('Package deleted successfully');
      } catch (error) {
        toast.error('Failed to delete package');
      }
    }
  };

  const handleEditPackage = (pkg) => {
    setPackageForm({
      ...pkg,
      images: pkg.images ? pkg.images.join(', ') : '',
      itinerary: pkg.itinerary ? pkg.itinerary.join('\n') : ''
    });
    setEditPackageId(pkg.id);
    setShowPackageModal(true);
  };

  const handleCreatePackageClick = () => {
    setEditPackageId(null);
    setPackageForm({ title: '', destination: '', country: '', description: '', price: '', duration: '', category: '', rating: 5.0, images: '', itinerary: '', hotelDetails: '', transportDetails: '', availableSlots: '' });
    setShowPackageModal(true);
  }

  const handlePackageSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...packageForm,
      images: packageForm.images ? packageForm.images.split(',').map(i => i.trim()) : [],
      itinerary: packageForm.itinerary ? packageForm.itinerary.split('\n').map(i => i.trim()) : [],
      price: parseFloat(packageForm.price),
      duration: parseInt(packageForm.duration),
      availableSlots: parseInt(packageForm.availableSlots),
      rating: parseFloat(packageForm.rating)
    };

    try {
      if (editPackageId) {
        const res = await apiClient.put(`/packages/${editPackageId}`, payload);
        setPackages(packages.map(p => p.id === editPackageId ? res.data : p));
        toast.success('Package updated successfully');
      } else {
        const res = await apiClient.post('/packages', payload);
        setPackages([...packages, res.data]);
        toast.success('Package created successfully');
      }
      setShowPackageModal(false);
    } catch (error) {
      toast.error(editPackageId ? 'Failed to update package' : 'Failed to create package');
    }
  };

  const calculateTotalRevenue = () => {
    return bookings.filter(b => b.bookingStatus === 'CONFIRMED').reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  };

  if (!user || user.role !== 'ROLE_ADMIN') return null;

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="w-full md:w-64 glass-card p-6 h-fit shrink-0">
          <div className="text-center pb-6 border-b border-white/10 mb-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-secondary to-primary rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4 shadow-lg">
              A
            </div>
            <h2 className="text-xl font-bold text-white">Admin Console</h2>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-medium border border-red-500/30">
              Superadmin
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {[ 
              { id: 'overview', icon: TrendingUp, label: 'Overview' },
              { id: 'bookings', icon: Calendar, label: 'Bookings' },
              { id: 'users', icon: Users, label: 'Users' },
              { id: 'packages', icon: Package, label: 'Packages' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors w-full text-left ${activeTab === tab.id ? 'bg-primary/20 text-primary border border-primary/30' : 'hover:bg-white/5 text-slate-300'}`}
              >
                <tab.icon className="w-5 h-5" /> {tab.label}
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {loading ? (
            <div className="text-center text-slate-400 py-12">Loading admin data...</div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  <h1 className="text-2xl font-bold text-white mb-6">Platform Overview</h1>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass-card p-6 rounded-2xl">
                      <Users className="w-8 h-8 text-primary mb-4" />
                      <p className="text-3xl font-bold text-white">{users.length}</p>
                      <p className="text-slate-400 text-sm mt-1">Total Registered Users</p>
                    </div>
                    <div className="glass-card p-6 rounded-2xl">
                      <Calendar className="w-8 h-8 text-secondary mb-4" />
                      <p className="text-3xl font-bold text-white">{bookings.length}</p>
                      <p className="text-slate-400 text-sm mt-1">Total Bookings</p>
                    </div>
                    <div className="glass-card p-6 rounded-2xl">
                      <TrendingUp className="w-8 h-8 text-green-400 mb-4" />
                      <p className="text-3xl font-bold text-white">${calculateTotalRevenue().toLocaleString()}</p>
                      <p className="text-slate-400 text-sm mt-1">Confirmed Revenue</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'users' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h1 className="text-2xl font-bold text-white mb-6">Registered Users</h1>
                  <div className="glass-card rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-white/5 border-b border-white/10">
                            <th className="p-4 text-sm font-medium text-slate-300">Name</th>
                            <th className="p-4 text-sm font-medium text-slate-300">Email</th>
                            <th className="p-4 text-sm font-medium text-slate-300">Role</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.map(u => (
                            <tr key={u.id} className="border-b border-white/5 hover:bg-white/5">
                              <td className="p-4 text-white">{u.name}</td>
                              <td className="p-4 text-slate-300">{u.email}</td>
                              <td className="p-4 text-slate-300">
                                <span className={`px-2 py-1 rounded text-xs ${u.role === 'ROLE_ADMIN' ? 'bg-red-500/20 text-red-400' : 'bg-primary/20 text-primary'}`}>
                                  {u.role}
                               </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'bookings' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h1 className="text-2xl font-bold text-white mb-6">Manage Bookings</h1>
                  <div className="glass-card rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-white/5 border-b border-white/10">
                            <th className="p-4 text-sm font-medium text-slate-300">ID</th>
                            <th className="p-4 text-sm font-medium text-slate-300">Package</th>
                            <th className="p-4 text-sm font-medium text-slate-300">Status</th>
                            <th className="p-4 text-sm font-medium text-slate-300">Total</th>
                            <th className="p-4 text-sm font-medium text-slate-300">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.map(b => (
                            <tr key={b.id} className="border-b border-white/5 hover:bg-white/5">
                              <td className="p-4 text-slate-400 text-xs font-mono">{b.id.substring(0,8)}...</td>
                              <td className="p-4 text-white">{b.packageTitle || b.packageId}</td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs ${b.bookingStatus === 'CONFIRMED' ? 'bg-green-500/20 text-green-400' : b.bookingStatus === 'CANCELLED' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                  {b.bookingStatus}
                                </span>
                              </td>
                              <td className="p-4 text-slate-300">${b.totalPrice}</td>
                              <td className="p-4 flex gap-2">
                                {b.bookingStatus !== 'CONFIRMED' && (
                                  <button onClick={() => handleStatusUpdate(b.id, 'CONFIRMED')} className="p-1.5 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30" title="Confirm">
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                )}
                                {b.bookingStatus !== 'CANCELLED' && (
                                  <button onClick={() => handleStatusUpdate(b.id, 'CANCELLED')} className="p-1.5 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30" title="Cancel">
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'packages' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-white">Manage Packages</h1>
                    <button onClick={handleCreatePackageClick} className="btn-primary flex items-center gap-2">
                      <Plus className="w-4 h-4" /> Add Package
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {packages.map(p => (
                      <div key={p.id} className="glass-card p-4 rounded-xl flex gap-4">
                        <img src={p.images?.[0] || 'https://via.placeholder.com/150'} alt={p.title} className="w-24 h-24 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-white line-clamp-1">{p.title}</h3>
                          <p className="text-sm text-slate-400">{p.destination}, {p.country}</p>
                          <div className="mt-2 flex justify-end gap-2">
                            <button onClick={() => handleEditPackage(p)} className="p-2 text-primary hover:bg-primary/20 rounded-lg transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeletePackage(p.id)} className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Add/Edit Package Modal */}
      {showPackageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
              <h2 className="text-2xl font-bold text-white">{editPackageId ? 'Edit Package' : 'Add New Package'}</h2>
              <button onClick={() => setShowPackageModal(false)} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handlePackageSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="Title" value={packageForm.title} onChange={e => setPackageForm({...packageForm, title: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
                <input required type="text" placeholder="Destination" value={packageForm.destination} onChange={e => setPackageForm({...packageForm, destination: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
                <input required type="text" placeholder="Country" value={packageForm.country} onChange={e => setPackageForm({...packageForm, country: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
                <input required type="number" placeholder="Price" value={packageForm.price} onChange={e => setPackageForm({...packageForm, price: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
                <input required type="number" placeholder="Duration (Days)" value={packageForm.duration} onChange={e => setPackageForm({...packageForm, duration: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
                <input required type="text" placeholder="Category" value={packageForm.category} onChange={e => setPackageForm({...packageForm, category: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
                <input required type="number" placeholder="Available Slots" value={packageForm.availableSlots} onChange={e => setPackageForm({...packageForm, availableSlots: e.target.value})} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
              </div>
              <textarea required placeholder="Description" value={packageForm.description} onChange={e => setPackageForm({...packageForm, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary h-24" />
              <input required type="text" placeholder="Image URLs (comma separated)" value={packageForm.images} onChange={e => setPackageForm({...packageForm, images: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary" />
              <textarea placeholder="Itinerary (one per line)" value={packageForm.itinerary} onChange={e => setPackageForm({...packageForm, itinerary: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-primary h-24" />
              <button type="submit" className="btn-primary w-full mt-4">{editPackageId ? 'Update Package' : 'Create Package'}</button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
