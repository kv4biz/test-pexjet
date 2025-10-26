"use client";

import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Plane, Calendar, DollarSign } from 'lucide-react';

interface Deal {
  id: number;
  from: string;
  to: string;
  date: string;
  price: string;
  aircraft: string;
  image: string;
}

const deals: Deal[] = [
  {
    id: 1,
    from: 'New York (JFK)',
    to: 'Miami (MIA)',
    date: 'Oct 28, 2025',
    price: '$12,500',
    aircraft: 'Citation X',
    image: 'https://images.unsplash.com/photo-1515135682005-9f1fa4ef2264?w=800&q=80',
  },
  {
    id: 2,
    from: 'Los Angeles (LAX)',
    to: 'Las Vegas (LAS)',
    date: 'Oct 30, 2025',
    price: '$8,900',
    aircraft: 'Learjet 75',
    image: 'https://images.unsplash.com/photo-1616748909432-c7facc5c417f?w=800&q=80',
  },
  {
    id: 3,
    from: 'London (LHR)',
    to: 'Paris (CDG)',
    date: 'Nov 2, 2025',
    price: '$15,200',
    aircraft: 'Gulfstream G650',
    image: 'https://images.unsplash.com/photo-1611401454589-e40b10d23fa7?w=800&q=80',
  },
  {
    id: 4,
    from: 'Dubai (DXB)',
    to: 'Singapore (SIN)',
    date: 'Nov 5, 2025',
    price: '$45,000',
    aircraft: 'Bombardier Global 7500',
    image: 'https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=800&q=80',
  },
  {
    id: 5,
    from: 'Tokyo (NRT)',
    to: 'Hong Kong (HKG)',
    date: 'Nov 8, 2025',
    price: '$28,500',
    aircraft: 'Falcon 8X',
    image: 'https://images.unsplash.com/photo-1692263211008-2dd087bb53b8?w=800&q=80',
  },
];

export default function EmptyLegDeals() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % deals.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + deals.length) % deals.length);
  };

  useEffect(() => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.scrollWidth / deals.length;
      scrollContainerRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: 'smooth',
      });
    }
  }, [currentIndex]);

  const visibleDeals = [
    deals[currentIndex],
    deals[(currentIndex + 1) % deals.length],
    deals[(currentIndex + 2) % deals.length],
  ];

  return (
    <section className="py-20 bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-[#0C0C0C] mb-4 text-center">
            Current Empty Leg Deals
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Take advantage of our empty leg flights and enjoy significant savings on luxury
            private jet travel.
          </p>

          {/* Desktop Carousel - Grid */}
          <div className="hidden md:block">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {visibleDeals.map((deal, index) => (
                <motion.div
                  key={deal.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border-2 border-transparent hover:border-[#D4AF37] transition-all duration-300 group cursor-pointer shadow-lg overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={deal.image}
                      alt={deal.aircraft}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white">
                      <Plane className="w-4 h-4" />
                      <span className="text-sm">{deal.aircraft}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-sm text-gray-500">From</div>
                          <div className="text-[#0C0C0C]">{deal.from}</div>
                        </div>
                        <div className="text-[#D4AF37]">→</div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">To</div>
                          <div className="text-[#0C0C0C]">{deal.to}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{deal.date}</span>
                    </div>

                    <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-[#D4AF37]" />
                        <span className="text-2xl text-[#0C0C0C]">{deal.price}</span>
                      </div>
                      <button className="text-[#D4AF37] group-hover:translate-x-1 transition-transform">
                        Book Now →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Carousel - Horizontal Scroll */}
          <div className="md:hidden mb-8">
            <div
              ref={scrollContainerRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {deals.map((deal) => (
                <div
                  key={deal.id}
                  className="flex-shrink-0 w-[85%] snap-center bg-white border-2 border-transparent shadow-lg overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={deal.image}
                      alt={deal.aircraft}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white">
                      <Plane className="w-4 h-4" />
                      <span className="text-sm">{deal.aircraft}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-sm text-gray-500">From</div>
                          <div className="text-[#0C0C0C]">{deal.from}</div>
                        </div>
                        <div className="text-[#D4AF37]">→</div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">To</div>
                          <div className="text-[#0C0C0C]">{deal.to}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{deal.date}</span>
                    </div>

                    <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-[#D4AF37]" />
                        <span className="text-2xl text-[#0C0C0C]">{deal.price}</span>
                      </div>
                      <button className="text-[#D4AF37]">Book Now →</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4">
            <button
              onClick={prev}
              className="w-12 h-12 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
