"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import logoBlackGold from 'figma:asset/1a1a0fb1eee7d250a5699b4ce143b5906f6e595d.png';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Simple auth check (in production, this would be server-side)
    if (email === 'admin@pexjet.com' && password === 'admin123') {
      window.location.href = '/admin/dashboard';
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <img src={logoBlackGold} alt="PexJet Admin" className="h-12 mx-auto mb-4" />
          <h1 className="text-2xl text-white mb-2">Admin Portal</h1>
          <p className="text-gray-400">Sign in to access the dashboard</p>
        </div>

        {/* Login Form */}
        <div className="bg-white border-2 border-[#D4AF37] p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                placeholder="admin@pexjet.com"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                placeholder="Enter password"
              />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-600 px-4 py-3 text-sm text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#D4AF37] text-[#0C0C0C] py-3 hover:bg-[#D4AF37]/90 transition-all text-center"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-gray-600 hover:text-[#D4AF37] transition-colors">
              ← Back to Website
            </a>
          </div>
        </div>

        <p className="text-gray-500 text-xs text-center mt-6">
          Demo credentials: admin@pexjet.com / admin123
        </p>
      </motion.div>
    </div>
  );
}
