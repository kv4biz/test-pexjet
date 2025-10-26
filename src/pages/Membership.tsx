"use client";

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Shield, Sparkles, Zap, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface MembershipTier {
  name: string;
  price: string;
  color: string;
  benefits: string[];
}

const tiers: MembershipTier[] = [
  {
    name: 'Silver',
    price: '$25,000/year',
    color: 'from-gray-300 to-gray-500',
    benefits: [
      'Priority booking access',
      '10% discount on all flights',
      'Complimentary ground transportation',
      '24/7 concierge service',
      'Access to exclusive lounges',
    ],
  },
  {
    name: 'Gold',
    price: '$50,000/year',
    color: 'from-[#D4AF37] to-[#C9A028]',
    benefits: [
      'All Silver benefits',
      '15% discount on all flights',
      'Complimentary catering upgrade',
      'Dedicated account manager',
      'Priority aircraft selection',
      'Flexible cancellation policy',
    ],
  },
  {
    name: 'Platinum',
    price: '$100,000/year',
    color: 'from-slate-400 to-slate-700',
    benefits: [
      'All Gold benefits',
      '20% discount on all flights',
      'Guaranteed aircraft availability',
      'Complimentary empty leg access',
      'Unlimited flight changes',
      'Exclusive member events',
      'Personal flight attendant',
    ],
  },
];

const benefitsCategories = [
  {
    title: 'Ultimate Comfort',
    icon: Sparkles,
    benefits: [
      'Luxurious cabin interiors with premium materials',
      'Fully customizable seating configurations',
      'State-of-the-art entertainment systems',
      'Gourmet catering from world-renowned chefs',
      'Premium amenities and refreshments',
    ],
  },
  {
    title: 'Time Efficiency',
    icon: Clock,
    benefits: [
      'Arrive 15 minutes before departure',
      'Access to over 5,000 private airports',
      'Direct flights to your destination',
      'Flexible scheduling on your timeline',
      'No security lines or delays',
    ],
  },
  {
    title: 'Privacy & Security',
    icon: Shield,
    benefits: [
      'Completely private travel experience',
      'Discretion and confidentiality guaranteed',
      'TSA Pre-Check and customs facilitation',
      'Secure baggage handling',
      'Background-checked crew members',
    ],
  },
  {
    title: 'Exclusive Perks',
    icon: Zap,
    benefits: [
      'Priority empty leg notifications',
      'Complimentary membership upgrades',
      'Access to luxury partner network',
      'Seasonal promotional offers',
      'Referral rewards program',
    ],
  },
  {
    title: 'Personalized Service',
    icon: Users,
    benefits: [
      'Dedicated account management team',
      '24/7 global concierge support',
      'Custom flight planning assistance',
      'Special requests and accommodations',
      'Seamless communication and updates',
    ],
  },
];

export default function Membership() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tier: '',
    message: '',
  });

  useEffect(() => {
    const scrollToSection = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const element = document.getElementById(hash);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    };

    scrollToSection();
    window.addEventListener('hashchange', scrollToSection);
    
    return () => window.removeEventListener('hashchange', scrollToSection);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', phone: '', tier: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1559385301-0187cb6eff46?w=1920&q=80"
          alt="Membership"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center text-white"
            >
              <h1 className="text-5xl md:text-6xl mb-4">PexJet Membership</h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
                Join the elite circle and experience luxury aviation like never before
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Tiers Section */}
      <section id="membership" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4">
              Membership Tiers
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Choose the membership level that best suits your travel needs and unlock
              exclusive benefits designed for the discerning traveler.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative overflow-hidden group"
              >
                {/* Card Design */}
                <div className={`bg-gradient-to-br ${tier.color} p-8 h-64 relative shadow-2xl transform hover:scale-105 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl text-white mb-2">{tier.name}</h3>
                      <div className="h-1 w-16 bg-white/50" />
                    </div>
                    <div>
                      <p className="text-white/80 text-sm mb-2">Annual Membership</p>
                      <p className="text-2xl text-white">{tier.price}</p>
                    </div>
                  </div>
                </div>

                {/* Benefits List */}
                <div className="bg-[#F7F7F7] p-6 border-2 border-gray-200">
                  <ul className="space-y-3">
                    {tier.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="#contact-form"
              className="inline-block px-10 py-4 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all"
            >
              Join Membership
            </a>
          </div>
        </div>
      </section>

      {/* Membership Benefits Section */}
      <section id="benefits" className="py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4">
              Membership Benefits
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6" />
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Discover the comprehensive benefits that come with being a PexJet member.
            </p>
          </motion.div>

          <div className="space-y-12">
            {benefitsCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 border-l-4 border-[#D4AF37]"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center">
                    <category.icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-2xl md:text-3xl text-[#0C0C0C]">{category.title}</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700">{benefit}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4">
                Contact Us
              </h2>
              <p className="text-gray-600 text-lg">
                Ready to join? Get in touch with our membership team today.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-[#F7F7F7] p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
                
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
                
                <select
                  name="tier"
                  value={formData.tier}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                >
                  <option value="">Select Membership Tier</option>
                  <option value="silver">Silver</option>
                  <option value="gold">Gold</option>
                  <option value="platinum">Platinum</option>
                </select>
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={6}
                required
                className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none mb-6"
              />

              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all text-lg"
              >
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
