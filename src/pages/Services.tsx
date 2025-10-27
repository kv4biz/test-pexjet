"use client";

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface Service {
  id: string;
  title: string;
  image: string;
  description: string;
}

const services: Service[] = [
  {
    id: 'charter',
    title: 'Charter Service',
    image: 'https://images.unsplash.com/photo-1616620418653-c2f1603f507d?w=1920&q=80',
    description: 'Experience the ultimate in personalized travel with our bespoke charter services. We provide on-demand access to our entire fleet, ensuring you travel on your schedule with complete flexibility. From business meetings to family vacations, our dedicated team handles every detail from flight planning to ground transportation, delivering a seamless journey tailored to your exact requirements.',
  },
  {
    id: 'catering',
    title: 'Inflight Catering',
    image: 'https://images.unsplash.com/photo-1680342627018-1cfc75d0597a?w=1920&q=80',
    description: 'Indulge in world-class culinary experiences at 40,000 feet. Our inflight catering service partners with renowned chefs and premium suppliers to create bespoke menus tailored to your preferences and dietary requirements. From champagne breakfasts to five-course dinners, we ensure every meal is a memorable part of your journey.',
  },
  {
    id: 'empty-leg',
    title: 'Empty Leg Services',
    image: 'https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=1920&q=80',
    description: 'Enjoy significant savings on luxury private jet travel with our empty leg services. When our aircraft reposition between flights, we offer these legs at substantially reduced rates. Access the same premium service and comfort while optimizing cost-efficiency. Subscribe to our empty leg alerts to never miss an opportunity.',
  },
  {
    id: 'corporate',
    title: 'Group/Corporate Flights',
    image: 'https://images.unsplash.com/photo-1583169327375-a5078762c09c?w=1920&q=80',
    description: 'Streamline your corporate travel with our specialized group and corporate flight solutions. Perfect for executive teams, board meetings, or company events, we provide customized flight programs that maximize productivity and minimize travel time. Benefit from dedicated account management, flexible scheduling, and volume-based pricing structures designed for business efficiency.',
  },
  {
    id: 'cargo',
    title: 'Cargo Services',
    image: 'https://images.unsplash.com/photo-1623699316763-ed3bba0ba85e?w=1920&q=80',
    description: 'Trust our secure and time-sensitive cargo services for your valuable shipments. Whether transporting critical business documents, medical supplies, or high-value goods, our dedicated cargo flights ensure your items arrive safely and on time. With specialized handling procedures and real-time tracking, we provide peace of mind for your most important deliveries.',
  },
];

const whyChooseUs = [
  'Uncompromising safety standards with rigorous maintenance protocols',
  '24/7 dedicated concierge service for all your travel needs',
  'Access to over 5,000 airports worldwide',
  'Transparent pricing with no hidden fees',
  'Experienced flight crew with thousands of flight hours',
  'State-of-the-art aircraft with luxury amenities',
];

export default function Services() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    // Handle hash navigation on mount and hash change
    const scrollToService = () => {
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

    scrollToService();
    window.addEventListener('hashchange', scrollToService);
    
    return () => window.removeEventListener('hashchange', scrollToService);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    });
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
          src="https://images.unsplash.com/photo-1692263211008-2dd087bb53b8?w=1920&q=80"
          alt="Services"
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
              <h1 className="text-5xl md:text-6xl mb-4">Our Services</h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
                Comprehensive private aviation solutions tailored to your needs
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:items-center"
                style={{
                  gridTemplateColumns: index % 2 === 1 ? '1fr 1fr' : '1fr 1fr',
                }}
              >
                {/* Image - Always first on mobile */}
                <div className={`order-1 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative h-[300px] md:h-[400px] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                
                {/* Content - Always second on mobile */}
                <div className={`order-2 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <h2 className="text-3xl md:text-4xl text-[#0C0C0C] mb-6">
                    {service.title}
                  </h2>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4">
              Why Choose PexJet
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              We are committed to delivering an unparalleled private aviation experience
              through excellence in service, safety, and reliability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start gap-4"
              >
                <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                <p className="text-gray-700 text-lg">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquire Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-600 text-lg">
                Have questions about our services? Fill out the form below and our team will
                get back to you shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-[#F7F7F7] p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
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
                
                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  >
                    <option value="">Select a Service</option>
                    <option value="charter">Charter Service</option>
                    <option value="catering">Inflight Catering</option>
                    <option value="empty-leg">Empty Leg Services</option>
                    <option value="corporate">Group/Corporate Flights</option>
                    <option value="cargo">Cargo Services</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={6}
                  required
                  className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all text-lg"
              >
                Send Enquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
