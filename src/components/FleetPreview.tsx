"use client";

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function FleetPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-8 text-center">
            Our Fleet
          </h2>

          <div className="relative h-[400px] md:h-[500px] overflow-hidden mb-6">
            <img
              src="https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=1920&q=80"
              alt="Luxury Private Jet"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          <div className="text-center max-w-3xl mx-auto mb-8">
            <p className="text-gray-700 text-lg leading-relaxed">
              Experience unparalleled luxury with our meticulously maintained fleet of premium
              aircraft. From light jets for quick getaways to ultra-long-range jets for
              intercontinental travel, we have the perfect aircraft for every journey.
            </p>
          </div>

          <div className="text-center">
            <a
              href="/fleet"
              className="inline-flex items-center gap-2 text-[#0C0C0C] hover:text-[#D4AF37] transition-colors group"
            >
              <span className="border-b-2 border-[#D4AF37] pb-1">View Fleet</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
