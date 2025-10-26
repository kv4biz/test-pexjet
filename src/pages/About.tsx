"use client";

import { useEffect } from 'react';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const executiveTeam = [
  {
    name: 'Richard Hamilton',
    title: 'Chief Executive Officer',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
  },
  {
    name: 'Victoria Chen',
    title: 'Chief Operating Officer',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
  },
  {
    name: 'Marcus Johnson',
    title: 'Chief Safety Officer',
    image: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?w=600&q=80',
  },
  {
    name: 'Elena Rodriguez',
    title: 'VP of Customer Experience',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
  },
];

const careers = [
  {
    title: 'Pilot - Captain',
    location: 'Multiple Locations',
    type: 'Full-time',
  },
  {
    title: 'Flight Attendant',
    location: 'New York, NY',
    type: 'Full-time',
  },
  {
    title: 'Aircraft Maintenance Engineer',
    location: 'Los Angeles, CA',
    type: 'Full-time',
  },
  {
    title: 'Customer Service Manager',
    location: 'Remote',
    type: 'Full-time',
  },
];

export default function About() {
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

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1566486978802-c487708a3eac?w=1920&q=80"
          alt="About PexJet"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center text-white"
            >
              <h1 className="text-5xl md:text-7xl mb-4">About PexJet</h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
                Redefining luxury private aviation through excellence, innovation, and
                uncompromising service
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Company Section */}
      <section id="company" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-6">Our Company</h2>
              <div className="w-24 h-1 bg-[#D4AF37] mb-8" />
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Founded in 2010, PexJet has established itself as a premier provider of
                luxury private aviation services. Our commitment to excellence has earned us
                the trust of discerning travelers worldwide, from Fortune 500 executives to
                celebrities and royal families.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                With a meticulously maintained fleet of state-of-the-art aircraft and a team
                of highly experienced professionals, we deliver unparalleled service that
                exceeds expectations at every turn. Our dedication to safety, comfort, and
                discretion sets us apart in the private aviation industry.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Today, PexJet operates globally, offering seamless travel experiences to over
                5,000 destinations worldwide. We continue to innovate and expand our
                services, always with one goal in mind: to provide the finest private
                aviation experience possible.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px]"
            >
              <img
                src="https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=1920&q=80"
                alt="Our Company"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] order-2 lg:order-1"
            >
              <img
                src="https://images.unsplash.com/photo-1716640667288-21b7cc937f96?w=1920&q=80"
                alt="Safety"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-6">Safety First</h2>
              <div className="w-24 h-1 bg-[#D4AF37] mb-8" />
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                At PexJet, safety is not just a priority—it's our foundation. We maintain
                the highest safety standards in the industry, exceeding all FAA and
                international aviation regulations. Every aircraft in our fleet undergoes
                rigorous maintenance protocols and regular safety inspections.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Our pilots are among the most experienced in the industry, with thousands of
                flight hours and continuous training programs. We employ a comprehensive
                Safety Management System (SMS) that monitors and enhances safety across all
                operations.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                From pre-flight inspections to post-flight analysis, every aspect of our
                operation is designed with safety in mind. When you fly with PexJet, you can
                rest assured that you're in the safest hands possible.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-6">
                The PexJet Experience
              </h2>
              <div className="w-24 h-1 bg-[#D4AF37] mb-8" />
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                From the moment you contact us to the moment you land, every detail is
                orchestrated to perfection. Our concierge service handles everything—from
                flight planning and catering to ground transportation and special requests.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Step into our aircraft and enter a world of unparalleled luxury. Handcrafted
                interiors, premium materials, and cutting-edge technology combine to create
                an environment of supreme comfort. Whether you need to work, relax, or
                entertain, our cabins adapt to your needs.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our commitment to excellence extends beyond the aircraft. We've cultivated
                relationships with luxury service providers worldwide, ensuring a seamless
                experience from departure to destination. This is private aviation elevated
                to an art form.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px]"
            >
              <img
                src="https://images.unsplash.com/photo-1661954864180-e61dea14208a?w=1920&q=80"
                alt="Experience"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Executive Committee Section */}
      <section id="executive" className="py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4">
              Executive Committee
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6" />
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Meet the visionary leaders driving PexJet's commitment to excellence in
              private aviation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {executiveTeam.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white overflow-hidden group"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl mb-1">{member.name}</h3>
                    <p className="text-[#D4AF37] text-sm">{member.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Section */}
      <section id="career" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4">
              Join Our Team
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6" />
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Be part of a world-class team dedicated to delivering exceptional private
              aviation experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {careers.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#F7F7F7] p-8 border-l-4 border-[#D4AF37] hover:shadow-lg transition-shadow"
              >
                <h3 className="text-2xl text-[#0C0C0C] mb-2">{job.title}</h3>
                <div className="flex items-center gap-4 text-gray-600 mb-4">
                  <span>{job.location}</span>
                  <span>•</span>
                  <span>{job.type}</span>
                </div>
                <a
                  href="#apply"
                  className="inline-block px-6 py-2 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] transition-all"
                >
                  Apply Now
                </a>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-6">
              Don't see a position that fits? Send us your resume and we'll keep you in
              mind for future opportunities.
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-4 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all"
            >
              Contact HR
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
