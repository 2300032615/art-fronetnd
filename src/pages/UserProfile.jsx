
import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import Spinner from '../components/Spinner';
import AnimatedPage from '../components/AnimatedPage';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', mobile: '', address: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        const response = await api.get('/auth/me');
        setUser(response.data);
        setForm({
          name: response.data.name,
          email: response.data.email,
          mobile: response.data.mobile || '',
          address: response.data.address || ''
        });
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserProfile();
  }, []);

  const handleEdit = () => {
    setEditing(true);
    setError('');
  };

  const handleCancel = () => {
    setEditing(false);
    setForm({ name: user.name, email: user.email });
    setError('');
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      // You may need to adjust the endpoint and payload to match your backend
      const response = await api.put('/auth/me', {
        name: form.name,
        email: form.email,
        mobile: form.mobile,
        address: form.address
      });
      setUser(response.data);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;
  if (!user) return <AnimatedPage><p>User profile not found.</p></AnimatedPage>;

  return (
    <AnimatedPage>
      <div className="min-h-[80vh] w-full flex items-center justify-center bg-gradient-to-br from-indigo-200 via-white to-indigo-300 py-10 px-2">
        <div className="w-full max-w-2xl bg-white/90 shadow-2xl rounded-3xl p-10 border border-indigo-300 flex flex-col items-center">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-indigo-600 rounded-full h-24 w-24 flex items-center justify-center text-white text-4xl font-bold mb-3 shadow-xl border-4 border-indigo-300">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
            <h1 className="text-3xl font-extrabold text-indigo-700 mb-2 tracking-wide drop-shadow">{user.name}</h1>
            <span className="text-base text-gray-500 font-semibold">{user.role === 'ROLE_SELLER' ? 'Seller' : 'Customer'}</span>
          </div>
          <div className="w-full space-y-6">
            {editing ? (
              <form onSubmit={handleSave} className="space-y-6">
                <div className="flex flex-col">
                  <label className="text-gray-700 font-semibold mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-indigo-50 text-lg"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-gray-700 font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-indigo-50 text-lg"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-gray-700 font-semibold mb-1">Mobile Number</label>
                  <input
                    type="text"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-indigo-50 text-lg"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-gray-700 font-semibold mb-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-indigo-50 text-lg"
                  />
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <div className="flex space-x-6 mt-6 justify-center">
                  <button type="submit" className="px-8 py-3 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition font-semibold text-lg" disabled={saving}>
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button type="button" className="px-8 py-3 bg-gray-300 text-gray-700 rounded-xl shadow hover:bg-gray-400 transition font-semibold text-lg" onClick={handleCancel} disabled={saving}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="flex items-center justify-between py-3 border-b border-indigo-100 text-lg">
                  <span className="text-gray-700 font-semibold">Email:</span>
                  <span className="text-indigo-700 font-semibold">{user.email}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-indigo-100 text-lg">
                  <span className="text-gray-700 font-semibold">Mobile Number:</span>
                  <span className="text-indigo-700 font-semibold">{user.mobile || 'Not Provided'}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-indigo-100 text-lg">
                  <span className="text-gray-700 font-semibold">Address:</span>
                  <span className="text-indigo-700 font-semibold">{user.address || 'Not Provided'}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-indigo-100 text-lg">
                  <span className="text-gray-700 font-semibold">Role:</span>
                  <span className="text-indigo-700 font-semibold">{user.role === 'ROLE_SELLER' ? 'Seller' : 'Customer'}</span>
                </div>
                <div className="mt-10 flex justify-center">
                  <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition font-semibold text-lg" onClick={handleEdit}>
                    Edit Profile
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default UserProfile;
