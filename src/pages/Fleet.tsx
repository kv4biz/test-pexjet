"use client";

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface Aircraft {
  id: number;
  name: string;
  image: string;
  description: string;
  specs: {
    luggageCapacity: string;
    interiorHeight: string;
    interiorWidth: string;
    aircraftType: string;
    aircraftName: string;
    classification: string;
  };
}

const fleet: Aircraft[] = [
  {
    id: 1,
    name: 'Gulfstream G650',
    image: 'https://images.unsplash.com/photo-1657409845150-f31d72aff3a0?w=1920&q=80',
    description: 'The epitome of luxury and performance, the Gulfstream G650 offers unparalleled comfort and range. With its spacious cabin and cutting-edge technology, this aircraft redefines long-range travel for the most discerning passengers.',
    specs: {
      luggageCapacity: '195 cu ft',
      interiorHeight: '6\'5"',
      interiorWidth: '8\'6"',
      aircraftType: 'Large Cabin',
      aircraftName: 'Gulfstream G650',
      classification: 'Ultra Long Range',
    },
  },
  {
    id: 2,
    name: 'Bombardier Global 7500',
    image: 'https://images.unsplash.com/photo-1719351030888-ad8fd251be38?w=1920&q=80',
    description: 'Experience the pinnacle of aviation excellence with the Bombardier Global 7500. Featuring the industry\'s longest range and a revolutionary wing design, this aircraft delivers exceptional performance and the smoothest ride possible.',
    specs: {
      luggageCapacity: '195 cu ft',
      interiorHeight: '6\'2"',
      interiorWidth: '8\'0"',
      aircraftType: 'Large Cabin',
      aircraftName: 'Bombardier Global 7500',
      classification: 'Ultra Long Range',
    },
  },
  {
    id: 3,
    name: 'Cessna Citation X',
    image: 'https://images.unsplash.com/photo-1657409845132-6c3096724946?w=1920&q=80',
    description: 'The fastest civilian aircraft in the world, the Citation X combines speed with comfort. Perfect for executives who value time, this jet offers a transcontinental range with remarkable efficiency and style.',
    specs: {
      luggageCapacity: '90 cu ft',
      interiorHeight: '5\'8"',
      interiorWidth: '5\'6"',
      aircraftType: 'Super Midsize',
      aircraftName: 'Cessna Citation X',
      classification: 'Long Range',
    },
  },
  {
    id: 4,
    name: 'Embraer Phenom 300',
    image: 'https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=1920&q=80',
    description: 'The best-selling light jet for a reason, the Phenom 300 offers exceptional performance and versatility. Its spacious cabin and advanced avionics make it ideal for regional and short-haul flights.',
    specs: {
      luggageCapacity: '84 cu ft',
      interiorHeight: '4\'11"',
      interiorWidth: '5\'1"',
      aircraftType: 'Light Jet',
      aircraftName: 'Embraer Phenom 300',
      classification: 'Light Jet',
    },
  },
  {
    id: 5,
    name: 'Dassault Falcon 8X',
    image: 'https://images.unsplash.com/photo-1692263211008-2dd087bb53b8?w=1920&q=80',
    description: 'Combining French elegance with cutting-edge technology, the Falcon 8X delivers an ultra-long-range capability with exceptional fuel efficiency. Its tri-jet configuration ensures superior performance and safety.',
    specs: {
      luggageCapacity: '140 cu ft',
      interiorHeight: '6\'2"',
      interiorWidth: '7\'8"',
      aircraftType: 'Large Cabin',
      aircraftName: 'Dassault Falcon 8X',
      classification: 'Ultra Long Range',
    },
  },
  {
    id: 6,
    name: 'Hawker 900XP',
    image: 'https://images.unsplash.com/photo-1661954864180-e61dea14208a?w=1920&q=80',
    description: 'A versatile midsize jet that excels in both performance and comfort. The Hawker 900XP features a spacious stand-up cabin and excellent range, making it perfect for coast-to-coast travel.',
    specs: {
      luggageCapacity: '53 cu ft',
      interiorHeight: '5\'9"',
      interiorWidth: '6\'0"',
      aircraftType: 'Midsize',
      aircraftName: 'Hawker 900XP',
      classification: 'Midsize',
    },
  },
  {
    id: 7,
    name: 'Learjet 75',
    image: 'https://images.unsplash.com/photo-1616748909432-c7facc5c417f?w=1920&q=80',
    description: 'The iconic Learjet 75 offers legendary performance and efficiency in a light jet package. With its advanced avionics and comfortable cabin, it\'s the perfect choice for business travelers seeking speed and reliability.',
    specs: {
      luggageCapacity: '65 cu ft',
      interiorHeight: '5\'1"',
      interiorWidth: '5\'1"',
      aircraftType: 'Light Jet',
      aircraftName: 'Learjet 75',
      classification: 'Light Jet',
    },
  },
  {
    id: 8,
    name: 'Citation Latitude',
    image: 'https://images.unsplash.com/photo-1515135682005-9f1fa4ef2264?w=1920&q=80',
    description: 'The Citation Latitude redefines the midsize category with its spacious flat-floor cabin and exceptional range. Advanced systems and superior comfort make every journey a pleasure.',
    specs: {
      luggageCapacity: '127 cu ft',
      interiorHeight: '6\'0"',
      interiorWidth: '6\'5"',
      aircraftType: 'Midsize',
      aircraftName: 'Citation Latitude',
      classification: 'Midsize',
    },
  },
  {
    id: 9,
    name: 'Challenger 350',
    image: 'https://images.unsplash.com/photo-1611401454589-e40b10d23fa7?w=1920&q=80',
    description: 'The Challenger 350 sets the standard for super midsize jets with its wide cabin, low cabin altitude, and smooth ride. Perfect for transcontinental flights with unmatched comfort.',
    specs: {
      luggageCapacity: '106 cu ft',
      interiorHeight: '6\'1"',
      interiorWidth: '7\'2"',
      aircraftType: 'Super Midsize',
      aircraftName: 'Challenger 350',
      classification: 'Super Midsize',
    },
  },
  {
    id: 10,
    name: 'Pilatus PC-24',
    image: 'https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=1920&q=80',
    description: 'The Super Versatile Jet that can land on unpaved runways. The PC-24 combines the flexibility of a turboprop with the performance of a light jet, opening up thousands of additional airports.',
    specs: {
      luggageCapacity: '82 cu ft',
      interiorHeight: '5\'5"',
      interiorWidth: '5\'7"',
      aircraftType: 'Light Jet',
      aircraftName: 'Pilatus PC-24',
      classification: 'Light Jet',
    },
  },
];

export default function Fleet() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % fleet.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + fleet.length) % fleet.length);
  };

  const currentAircraft = fleet[currentIndex];
  const progress = ((currentIndex + 1) / fleet.length) * 100;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1657409845150-f31d72aff3a0?w=1920&q=80"
          alt="Fleet"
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
              <h1 className="text-5xl md:text-6xl mb-4">Our Fleet</h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
                Experience luxury and performance with our meticulously maintained fleet of premium aircraft
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Main Content */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Carousel Controls and Pagination */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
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
              
              <div className="text-[#0C0C0C]">
                <span className="text-2xl">{currentIndex + 1}</span>
                <span className="text-gray-400"> of {fleet.length}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-0.5 bg-gray-200">
              <motion.div
                className="absolute top-0 left-0 h-full bg-[#D4AF37]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Aircraft Display */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            {/* Massive Image */}
            <div className="relative h-[400px] md:h-[600px] overflow-hidden mb-8">
              <img
                src={currentAircraft.image}
                alt={currentAircraft.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Aircraft Name */}
            <h2 className="text-3xl md:text-4xl text-[#0C0C0C] mb-6">
              {currentAircraft.name}
            </h2>

            {/* Description */}
            <p className="text-gray-700 text-lg leading-relaxed mb-10 max-w-4xl">
              {currentAircraft.description}
            </p>

            {/* Technical Specifications */}
            <div className="bg-[#F7F7F7] p-8 border-l-4 border-[#D4AF37]">
              <h3 className="text-2xl text-[#0C0C0C] mb-6">Technical Specifications</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="border-b border-gray-300 pb-4">
                  <div className="text-sm text-gray-500 mb-1">Aircraft Name</div>
                  <div className="text-[#0C0C0C]">{currentAircraft.specs.aircraftName}</div>
                </div>
                
                <div className="border-b border-gray-300 pb-4">
                  <div className="text-sm text-gray-500 mb-1">Aircraft Type</div>
                  <div className="text-[#0C0C0C]">{currentAircraft.specs.aircraftType}</div>
                </div>
                
                <div className="border-b border-gray-300 pb-4">
                  <div className="text-sm text-gray-500 mb-1">Classification</div>
                  <div className="text-[#0C0C0C]">{currentAircraft.specs.classification}</div>
                </div>
                
                <div className="border-b border-gray-300 pb-4">
                  <div className="text-sm text-gray-500 mb-1">Interior Height</div>
                  <div className="text-[#0C0C0C]">{currentAircraft.specs.interiorHeight}</div>
                </div>
                
                <div className="border-b border-gray-300 pb-4">
                  <div className="text-sm text-gray-500 mb-1">Interior Width</div>
                  <div className="text-[#0C0C0C]">{currentAircraft.specs.interiorWidth}</div>
                </div>
                
                <div className="border-b border-gray-300 pb-4">
                  <div className="text-sm text-gray-500 mb-1">Luggage Capacity</div>
                  <div className="text-[#0C0C0C]">{currentAircraft.specs.luggageCapacity}</div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-10 text-center">
              <a
                href="#quote"
                className="inline-block px-10 py-4 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all"
              >
                Request a Quote
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
