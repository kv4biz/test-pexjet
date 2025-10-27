"use client";

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Shield, Sparkles, Zap, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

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
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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

      {/* Platinum Membership Section */}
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
              Exclusive Platinum Membership
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Experience the pinnacle of private aviation with unparalleled benefits and exclusive access
            </p>
          </motion.div>

          {/* Membership Card */}
          <div className="max-w-5xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {/* Membership Card Visual */}
              <div className="relative overflow-hidden group">
                <div className="bg-gradient-to-br from-slate-400 to-slate-700 p-12 h-80 relative shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-4xl text-white mb-4">Platinum</h3>
                      <div className="h-1 w-24 bg-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="text-white/80 mb-2">Annual Membership</p>
                      <p className="text-3xl text-white">$10,000 / Year</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Membership Description */}
              <div>
                <h3 className="text-3xl text-[#0C0C0C] mb-6">PexJet Platinum</h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Elevate your travel experience to unprecedented heights. PexJet Platinum Membership offers you exclusive access to our fleet, priority booking, and personalized concierge service that anticipates your every need.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  Join a community of distinguished travelers who demand excellence and receive nothing less than perfection in every journey.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">20% discount on all flights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Guaranteed aircraft availability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Complimentary empty leg access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Unlimited flight changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Exclusive member events</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">24/7 dedicated concierge team</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Lifestyle Photo Collage */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
          >
            <div className="h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1661954864180-e61dea14208a?w=600&q=80"
                alt="Luxury Interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=600&q=80"
                alt="Premium Travel"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1655401435637-8ab783ecc58a?w=600&q=80"
                alt="Elite Lifestyle"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1566486978802-c487708a3eac?w=600&q=80"
                alt="Private Aviation"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          {/* PexJet Members Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-3xl text-[#0C0C0C] mb-8 text-center">Meet Our Distinguished Members</h3>
            <div className="flex flex-wrap justify-center gap-0">
              {[
                'https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?w=400&q=80',
                'https://images.unsplash.com/photo-1640876305588-dbdab5869200?w=400&q=80',
                'https://images.unsplash.com/photo-1606002830191-c1b4f20e6cda?w=400&q=80',
                'https://images.unsplash.com/photo-1708195886023-3ecb00ac7a49?w=400&q=80',
                'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
                'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
                'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
                'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
                'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
              ].map((photo, index) => (
                <div key={index} className="w-1/5 sm:w-1/5 md:w-1/5 aspect-square overflow-hidden">
                  <img
                    src={photo}
                    alt={`Member ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          <div className="text-center">
            <a
              href="#contact-form"
              className="inline-block px-10 py-4 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all mr-4 mb-4"
            >
              Join Membership
            </a>
            <a
              href="/contact"
              className="inline-block px-10 py-4 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all mb-4"
            >
              Speak with Concierge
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
              Discover the comprehensive benefits that come with being a PexJet Platinum member.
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

              <div className="mb-6">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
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
