"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Users, Plane } from 'lucide-react';
import { DateTimePicker } from '../components/DateTimePicker';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../components/ui/pagination';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface EmptyLegFlight {
  id: number;
  from: string;
  to: string;
  date: string;
  time: string;
  aircraft: string;
  originalPrice: string;
  discountedPrice: string;
  discount: string;
  pax: number;
}

const emptyLegFlights: EmptyLegFlight[] = [
  {
    id: 1,
    from: 'Lagos',
    to: 'London',
    date: 'Nov 15, 2025',
    time: '14:30',
    aircraft: 'Gulfstream G650',
    originalPrice: '$85,000',
    discountedPrice: '$42,500',
    discount: '50%',
    pax: 14,
  },
  {
    id: 2,
    from: 'New York',
    to: 'Miami',
    date: 'Nov 18, 2025',
    time: '10:00',
    aircraft: 'Cessna Citation X',
    originalPrice: '$12,000',
    discountedPrice: '$7,200',
    discount: '40%',
    pax: 9,
  },
  {
    id: 3,
    from: 'Dubai',
    to: 'Paris',
    date: 'Nov 20, 2025',
    time: '18:45',
    aircraft: 'Bombardier Global 7500',
    originalPrice: '$95,000',
    discountedPrice: '$52,250',
    discount: '45%',
    pax: 17,
  },
  {
    id: 4,
    from: 'Los Angeles',
    to: 'Las Vegas',
    date: 'Nov 22, 2025',
    time: '16:15',
    aircraft: 'Embraer Phenom 300',
    originalPrice: '$5,500',
    discountedPrice: '$3,300',
    discount: '40%',
    pax: 7,
  },
];

export default function EmptyLegResults() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    from: '',
    to: '',
    date: '',
    pax: '',
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl text-white mb-4">Empty Leg Availability</h1>
            <p className="text-gray-300 text-lg">
              Discover exclusive empty leg opportunities with significant savings
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and Results */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Panel */}
            <div className="lg:col-span-1">
              <div className="bg-[#F7F7F7] p-6 sticky top-24">
                <h3 className="text-xl text-[#0C0C0C] mb-6">Filter Results</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">From</label>
                    <input
                      type="text"
                      name="from"
                      value={filters.from}
                      onChange={handleFilterChange}
                      placeholder="Departure City"
                      className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-2 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">To</label>
                    <input
                      type="text"
                      name="to"
                      value={filters.to}
                      onChange={handleFilterChange}
                      placeholder="Destination City"
                      className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-2 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Date</label>
                    <DateTimePicker
                      value={filters.date}
                      onChange={(value) => setFilters({ ...filters, date: value })}
                      placeholder="Select date"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Passengers</label>
                    <input
                      type="number"
                      name="pax"
                      value={filters.pax}
                      onChange={handleFilterChange}
                      placeholder="Number of passengers"
                      min="1"
                      className="w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-2 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>

                  <button className="w-full bg-[#D4AF37] text-[#0C0C0C] py-3 hover:bg-[#D4AF37]/90 transition-all">
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Results List */}
            <div className="lg:col-span-3">
              {emptyLegFlights.length > 0 ? (
                <>
                  <div className="mb-6">
                    <p className="text-gray-600">
                      Showing {emptyLegFlights.length} available empty leg flights
                    </p>
                  </div>

                  <div className="space-y-6">
                    {emptyLegFlights.map((flight, index) => (
                      <motion.div
                        key={flight.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="bg-white border-2 border-gray-200 hover:border-[#D4AF37] transition-all p-6"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                          {/* Route */}
                          <div className="md:col-span-4">
                            <div className="flex items-center gap-3 mb-2">
                              <MapPin className="w-5 h-5 text-[#D4AF37]" />
                              <div>
                                <div className="text-2xl text-[#0C0C0C]">
                                  {flight.from} → {flight.to}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>{flight.date} at {flight.time}</span>
                            </div>
                          </div>

                          {/* Aircraft & Pax */}
                          <div className="md:col-span-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Plane className="w-4 h-4 text-gray-500" />
                              <span className="text-gray-700">{flight.aircraft}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-gray-500" />
                              <span className="text-gray-600">Up to {flight.pax} passengers</span>
                            </div>
                          </div>

                          {/* Pricing */}
                          <div className="md:col-span-3">
                            <div className="bg-[#D4AF37]/10 px-4 py-2 inline-block mb-2">
                              <span className="text-[#D4AF37] text-sm">Save {flight.discount}</span>
                            </div>
                            <div className="text-gray-500 line-through text-sm">{flight.originalPrice}</div>
                            <div className="text-2xl text-[#0C0C0C]">{flight.discountedPrice}</div>
                          </div>

                          {/* CTA */}
                          <div className="md:col-span-2">
                            <a
                              href="/quote"
                              className="block w-full text-center px-6 py-3 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all"
                            >
                              Request Quote
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Pagination */}
                  <div className="mt-12">
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious 
                            href="#" 
                            onClick={(e) => {
                              e.preventDefault();
                              if (currentPage > 1) setCurrentPage(currentPage - 1);
                            }}
                            className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'hover:bg-[#D4AF37] hover:text-white'}
                          />
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationLink 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); setCurrentPage(1); }}
                            isActive={currentPage === 1}
                            className={currentPage === 1 ? 'bg-[#D4AF37] text-white' : 'hover:bg-[#D4AF37] hover:text-white'}
                          >
                            1
                          </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationNext 
                            href="#" 
                            onClick={(e) => {
                              e.preventDefault();
                              if (currentPage < 1) setCurrentPage(currentPage + 1);
                            }}
                            className="hover:bg-[#D4AF37] hover:text-white"
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  </div>
                </>
              ) : (
                /* Empty State */
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-[#F7F7F7] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Plane className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-2xl text-[#0C0C0C] mb-4">
                    No empty leg flights match your search
                  </h3>
                  <p className="text-gray-600 mb-8">
                    Speak to our concierge team to explore other available options
                  </p>
                  <a
                    href="/contact"
                    className="inline-block px-8 py-3 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all"
                  >
                    Contact Concierge
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
