"use client";

import { useState } from 'react';
import { Calendar, Users, Plus, ArrowLeftRight, Search, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

type TabType = 'charter' | 'emptyLeg';
type TripType = 'oneWay' | 'roundTrip' | 'multiLeg';

interface Flight {
  id: string;
  from: string;
  to: string;
}

const airports = [
  { code: 'JFK', city: 'New York', country: 'USA', flag: '🇺🇸' },
  { code: 'LAX', city: 'Los Angeles', country: 'USA', flag: '🇺🇸' },
  { code: 'LHR', city: 'London', country: 'UK', flag: '🇬🇧' },
  { code: 'DXB', city: 'Dubai', country: 'UAE', flag: '🇦🇪' },
  { code: 'CDG', city: 'Paris', country: 'France', flag: '🇫🇷' },
  { code: 'NRT', city: 'Tokyo', country: 'Japan', flag: '🇯🇵' },
  { code: 'SIN', city: 'Singapore', country: 'Singapore', flag: '🇸🇬' },
  { code: 'FRA', city: 'Frankfurt', country: 'Germany', flag: '🇩🇪' },
];

export default function AdvancedSearch() {
  const [activeTab, setActiveTab] = useState<TabType>('charter');
  const [tripType, setTripType] = useState<TripType>('oneWay');
  const [passengers, setPassengers] = useState(1);
  const [flights, setFlights] = useState<Flight[]>([{ id: '1', from: '', to: '' }]);
  const [showFromDropdown, setShowFromDropdown] = useState<string | null>(null);
  const [showToDropdown, setShowToDropdown] = useState<string | null>(null);

  const addFlight = () => {
    setFlights([...flights, { id: Date.now().toString(), from: '', to: '' }]);
  };

  const removeFlight = (id: string) => {
    setFlights(flights.filter((f) => f.id !== id));
  };

  const swapLocations = (id: string) => {
    setFlights(
      flights.map((f) => (f.id === id ? { ...f, from: f.to, to: f.from } : f))
    );
  };

  return (
    <div className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-[#1a1a1a] border border-[#D4AF37]/20 p-6 md:p-8 shadow-2xl"
        >
          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-gray-700">
            <button
              onClick={() => setActiveTab('charter')}
              className={`pb-3 px-4 transition-all ${
                activeTab === 'charter'
                  ? 'border-b-2 border-[#D4AF37] text-[#D4AF37]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Charter
            </button>
            <button
              onClick={() => setActiveTab('emptyLeg')}
              className={`pb-3 px-4 transition-all ${
                activeTab === 'emptyLeg'
                  ? 'border-b-2 border-[#D4AF37] text-[#D4AF37]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Empty Leg
            </button>
          </div>

          {/* Trip Type Radio Buttons - Only for Charter */}
          {activeTab === 'charter' && (
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6">
              <label className="flex items-center gap-2 text-white cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  value="oneWay"
                  checked={tripType === 'oneWay'}
                  onChange={(e) => setTripType(e.target.value as TripType)}
                  className="w-4 h-4 accent-[#D4AF37]"
                />
                One-Way
              </label>
              <label className="flex items-center gap-2 text-white cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  value="roundTrip"
                  checked={tripType === 'roundTrip'}
                  onChange={(e) => setTripType(e.target.value as TripType)}
                  className="w-4 h-4 accent-[#D4AF37]"
                />
                Round Trip
              </label>
              <label className="flex items-center gap-2 text-white cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  value="multiLeg"
                  checked={tripType === 'multiLeg'}
                  onChange={(e) => setTripType(e.target.value as TripType)}
                  className="w-4 h-4 accent-[#D4AF37]"
                />
                Multi-Leg
              </label>
            </div>
          )}

          {/* Flight Inputs */}
          <div className="space-y-4">
            {(tripType === 'multiLeg' ? flights : [flights[0]]).map((flight, index) => (
              <div key={flight.id}>
                {/* Desktop Layout - Single Line */}
                <div className="hidden lg:flex items-stretch">
                  {/* From */}
                  <div className="flex-1 relative">
                    <div className="relative h-full">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                      <input
                        type="text"
                        placeholder="From: Airport, City"
                        value={flight.from}
                        onChange={(e) =>
                          setFlights(
                            flights.map((f) =>
                              f.id === flight.id ? { ...f, from: e.target.value } : f
                            )
                          )
                        }
                        onFocus={() => setShowFromDropdown(flight.id)}
                        onBlur={() => setTimeout(() => setShowFromDropdown(null), 200)}
                        className="w-full h-full bg-[#0C0C0C] border-r-0 border border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors"
                      />
                      {showFromDropdown === flight.id && (
                        <div className="absolute top-full left-0 right-0 mt-0 bg-[#0C0C0C] border border-gray-700 max-h-60 overflow-y-auto shadow-xl z-30">
                          {airports
                            .filter(
                              (a) =>
                                a.city.toLowerCase().includes(flight.from.toLowerCase()) ||
                                a.code.toLowerCase().includes(flight.from.toLowerCase()) ||
                                a.country.toLowerCase().includes(flight.from.toLowerCase())
                            )
                            .map((airport) => (
                              <button
                                key={airport.code}
                                onMouseDown={() => {
                                  setFlights(
                                    flights.map((f) =>
                                      f.id === flight.id
                                        ? { ...f, from: `${airport.code} - ${airport.city}` }
                                        : f
                                    )
                                  );
                                }}
                                className="w-full text-left px-4 py-3 hover:bg-[#D4AF37]/10 text-white border-b border-gray-800 last:border-b-0"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{airport.flag}</span>
                                  <div>
                                    <div className="text-[#D4AF37]">{airport.code}</div>
                                    <div className="text-sm text-gray-400">
                                      {airport.city}, {airport.country}
                                    </div>
                                  </div>
                                </div>
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Swap Button */}
                  <button
                    onClick={() => swapLocations(flight.id)}
                    className="px-3 bg-[#0C0C0C] border-y border-gray-700 text-gray-400 hover:text-[#D4AF37] transition-colors flex items-center justify-center"
                  >
                    <ArrowLeftRight className="w-5 h-5" />
                  </button>

                  {/* To */}
                  <div className="flex-1 relative">
                    <div className="relative h-full">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                      <input
                        type="text"
                        placeholder="To: Airport, City"
                        value={flight.to}
                        onChange={(e) =>
                          setFlights(
                            flights.map((f) =>
                              f.id === flight.id ? { ...f, to: e.target.value } : f
                            )
                          )
                        }
                        onFocus={() => setShowToDropdown(flight.id)}
                        onBlur={() => setTimeout(() => setShowToDropdown(null), 200)}
                        className="w-full h-full bg-[#0C0C0C] border-r-0 border-y border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors"
                      />
                      {showToDropdown === flight.id && (
                        <div className="absolute top-full left-0 right-0 mt-0 bg-[#0C0C0C] border border-gray-700 max-h-60 overflow-y-auto shadow-xl z-30">
                          {airports
                            .filter(
                              (a) =>
                                a.city.toLowerCase().includes(flight.to.toLowerCase()) ||
                                a.code.toLowerCase().includes(flight.to.toLowerCase()) ||
                                a.country.toLowerCase().includes(flight.to.toLowerCase())
                            )
                            .map((airport) => (
                              <button
                                key={airport.code}
                                onMouseDown={() => {
                                  setFlights(
                                    flights.map((f) =>
                                      f.id === flight.id
                                        ? { ...f, to: `${airport.code} - ${airport.city}` }
                                        : f
                                    )
                                  );
                                }}
                                className="w-full text-left px-4 py-3 hover:bg-[#D4AF37]/10 text-white border-b border-gray-800 last:border-b-0"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{airport.flag}</span>
                                  <div>
                                    <div className="text-[#D4AF37]">{airport.code}</div>
                                    <div className="text-sm text-gray-400">
                                      {airport.city}, {airport.country}
                                    </div>
                                  </div>
                                </div>
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Date */}
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                    <input
                      type="date"
                      placeholder="Date"
                      className="h-full bg-[#0C0C0C] border-y border-r-0 border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors min-w-[180px]"
                    />
                  </div>

                  {/* Return Date (Round Trip only) */}
                  {tripType === 'roundTrip' && (
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                      <input
                        type="date"
                        placeholder="Return"
                        className="h-full bg-[#0C0C0C] border-y border-r-0 border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors min-w-[180px]"
                      />
                    </div>
                  )}

                  {/* Passengers */}
                  <div className="flex items-center gap-2 bg-[#0C0C0C] border border-gray-700 px-4 py-3 min-w-[160px]">
                    <Users className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    <button
                      onClick={() => setPassengers(Math.max(1, passengers - 1))}
                      className="w-7 h-7 flex items-center justify-center border border-gray-600 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors flex-shrink-0"
                    >
                      −
                    </button>
                    <span className="text-white text-center min-w-[20px]">{passengers}</span>
                    <button
                      onClick={() => setPassengers(passengers + 1)}
                      className="w-7 h-7 flex items-center justify-center border border-gray-600 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors flex-shrink-0"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Flight Button (Multi-Leg only) */}
                  {tripType === 'multiLeg' && flights.length > 1 && activeTab === 'charter' && (
                    <button
                      onClick={() => removeFlight(flight.id)}
                      className="px-4 bg-red-900/20 border border-red-900/50 text-red-400 hover:bg-red-900/30 transition-colors text-center"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {/* Mobile Layout - Vertical Stack */}
                <div className="lg:hidden space-y-0">
                  {/* From and Swap Button Container */}
                  <div className="relative flex">
                    <div className="flex-1 relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                      <input
                        type="text"
                        placeholder="From: Airport, City"
                        value={flight.from}
                        onChange={(e) =>
                          setFlights(
                            flights.map((f) =>
                              f.id === flight.id ? { ...f, from: e.target.value } : f
                            )
                          )
                        }
                        onFocus={() => setShowFromDropdown(flight.id)}
                        onBlur={() => setTimeout(() => setShowFromDropdown(null), 200)}
                        className="w-full bg-[#0C0C0C] border border-r-0 border-b-0 border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors"
                      />
                      {showFromDropdown === flight.id && (
                        <div className="absolute top-full left-0 right-0 mt-0 bg-[#0C0C0C] border border-gray-700 max-h-60 overflow-y-auto shadow-xl z-30">
                          {airports
                            .filter(
                              (a) =>
                                a.city.toLowerCase().includes(flight.from.toLowerCase()) ||
                                a.code.toLowerCase().includes(flight.from.toLowerCase()) ||
                                a.country.toLowerCase().includes(flight.from.toLowerCase())
                            )
                            .map((airport) => (
                              <button
                                key={airport.code}
                                onMouseDown={() => {
                                  setFlights(
                                    flights.map((f) =>
                                      f.id === flight.id
                                        ? { ...f, from: `${airport.code} - ${airport.city}` }
                                        : f
                                    )
                                  );
                                }}
                                className="w-full text-left px-4 py-3 hover:bg-[#D4AF37]/10 text-white border-b border-gray-800 last:border-b-0"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{airport.flag}</span>
                                  <div>
                                    <div className="text-[#D4AF37]">{airport.code}</div>
                                    <div className="text-sm text-gray-400">
                                      {airport.city}, {airport.country}
                                    </div>
                                  </div>
                                </div>
                              </button>
                            ))}
                        </div>
                      )}
                    </div>

                    {/* Swap Button - On the right end */}
                    <button
                      onClick={() => swapLocations(flight.id)}
                      className="px-3 py-3 bg-[#0C0C0C] border border-b-0 border-gray-700 text-gray-400 hover:text-[#D4AF37] transition-colors flex items-center justify-center"
                    >
                      <ArrowLeftRight className="w-5 h-5 rotate-90" />
                    </button>
                  </div>

                  {/* To */}
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                    <input
                      type="text"
                      placeholder="To: Airport, City"
                      value={flight.to}
                      onChange={(e) =>
                        setFlights(
                          flights.map((f) =>
                            f.id === flight.id ? { ...f, to: e.target.value } : f
                          )
                        )
                      }
                      onFocus={() => setShowToDropdown(flight.id)}
                      onBlur={() => setTimeout(() => setShowToDropdown(null), 200)}
                      className="w-full bg-[#0C0C0C] border border-b-0 border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors"
                    />
                    {showToDropdown === flight.id && (
                      <div className="absolute top-full left-0 right-0 mt-0 bg-[#0C0C0C] border border-gray-700 max-h-60 overflow-y-auto shadow-xl z-30">
                        {airports
                          .filter(
                            (a) =>
                              a.city.toLowerCase().includes(flight.to.toLowerCase()) ||
                              a.code.toLowerCase().includes(flight.to.toLowerCase()) ||
                              a.country.toLowerCase().includes(flight.to.toLowerCase())
                          )
                          .map((airport) => (
                            <button
                              key={airport.code}
                              onMouseDown={() => {
                                setFlights(
                                  flights.map((f) =>
                                    f.id === flight.id
                                      ? { ...f, to: `${airport.code} - ${airport.city}` }
                                      : f
                                  )
                                );
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-[#D4AF37]/10 text-white border-b border-gray-800 last:border-b-0"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{airport.flag}</span>
                                <div>
                                  <div className="text-[#D4AF37]">{airport.code}</div>
                                  <div className="text-sm text-gray-400">
                                    {airport.city}, {airport.country}
                                  </div>
                                </div>
                              </div>
                            </button>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* Date */}
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                    <input
                      type="date"
                      className="w-full bg-[#0C0C0C] border border-b-0 border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors"
                    />
                  </div>

                  {/* Return Date (Round Trip only) */}
                  {tripType === 'roundTrip' && (
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                      <input
                        type="date"
                        className="w-full bg-[#0C0C0C] border border-b-0 border-gray-700 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none focus:z-20 transition-colors"
                      />
                    </div>
                  )}

                  {/* Passengers */}
                  <div className="flex items-center gap-3 bg-[#0C0C0C] border border-gray-700 px-4 py-3">
                    <Users className="w-5 h-5 text-gray-500" />
                    <button
                      onClick={() => setPassengers(Math.max(1, passengers - 1))}
                      className="w-8 h-8 flex items-center justify-center border border-gray-600 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                    >
                      −
                    </button>
                    <span className="text-white flex-1 text-center">{passengers}</span>
                    <button
                      onClick={() => setPassengers(passengers + 1)}
                      className="w-8 h-8 flex items-center justify-center border border-gray-600 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Flight Button (Multi-Leg only) */}
                  {tripType === 'multiLeg' && flights.length > 1 && activeTab === 'charter' && (
                    <button
                      onClick={() => removeFlight(flight.id)}
                      className="w-full text-red-500 hover:text-red-400 text-sm py-2 border border-gray-700 bg-[#0C0C0C] text-center"
                    >
                      Remove Flight
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Add Flight Button (Multi-Leg only) */}
            {tripType === 'multiLeg' && activeTab === 'charter' && (
              <button
                onClick={addFlight}
                className="flex items-center gap-2 text-[#D4AF37] hover:text-[#D4AF37]/80 transition-colors mt-4"
              >
                <Plus className="w-4 h-4" />
                Add Flight
              </button>
            )}
          </div>

          {/* Action Button */}
          <div className="mt-8">
            <a
              href={activeTab === 'emptyLeg' ? '/empty-leg-results' : '/quote'}
              className="w-full bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              {activeTab === 'emptyLeg' ? 'Search' : 'Request Quote'}
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
