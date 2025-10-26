"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send } from 'lucide-react';

export default function NewsletterCTA() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <section className="py-24 bg-[#0C0C0C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Mail className="w-16 h-16 text-[#D4AF37] mx-auto mb-6" />
          
          <h2 className="text-4xl md:text-5xl text-white mb-4">
            Stay Informed
          </h2>
          
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive offers, empty leg deals, and the latest
            news in luxury private aviation.
          </p>

          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 bg-white/10 border-2 border-gray-700 text-white placeholder-gray-500 px-6 py-4 focus:border-[#D4AF37] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all flex items-center justify-center gap-2 group"
              >
                Subscribe
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
