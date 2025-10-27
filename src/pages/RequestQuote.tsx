"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Check,
  ArrowLeftRight,
  X
} from 'lucide-react';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { DateTimePicker } from '../components/DateTimePicker';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface TripLeg {
  from: string;
  to: string;
  date: string;
  time: string;
}

export default function RequestQuote() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    // Step 1
    charterType: 'one-way',
    legs: [{
      from: '',
      to: '',
      date: '',
      time: '',
    }] as TripLeg[],
    returnDate: '',
    returnTime: '',
    
    // Step 2
    aircraftCategory: '',
    addOns: {
      catering: false,
      groundTransport: false,
      wifi: false,
      concierge: false,
    },
    
    // Step 3
    passengerCount: 1,
    luggageCount: 1,
    specialRequests: '',
    
    // Step 4
    fullName: '',
    email: '',
    phone: '',
    countryCode: '+1',
    contactMethod: 'email',
    urgent: false,
  });

  const totalSteps = 5;

  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleLegChange = (index: number, field: string, value: string) => {
    const newLegs = [...formData.legs];
    newLegs[index] = { ...newLegs[index], [field]: value };
    setFormData({ ...formData, legs: newLegs });
  };

  const addLeg = () => {
    setFormData({
      ...formData,
      legs: [...formData.legs, { from: '', to: '', date: '', time: '' }],
    });
  };

  const removeLeg = (index: number) => {
    const newLegs = formData.legs.filter((_, i) => i !== index);
    setFormData({ ...formData, legs: newLegs });
  };

  const swapLocations = (index: number) => {
    const newLegs = [...formData.legs];
    const temp = newLegs[index].from;
    newLegs[index].from = newLegs[index].to;
    newLegs[index].to = temp;
    setFormData({ ...formData, legs: newLegs });
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl text-white mb-4">Request a Quote</h1>
            <p className="text-gray-300 text-lg">
              Complete the form below and our concierge team will contact you shortly
            </p>
          </motion.div>
        </div>
      </section>

      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-2">
              {Array.from({ length: totalSteps }).map((_, index) => (
                <div
                  key={index}
                  className={`flex-1 h-1 mx-1 transition-all ${
                    index + 1 <= currentStep ? 'bg-[#D4AF37]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <div className="text-center text-sm text-gray-600">
              Step {currentStep} of {totalSteps}
            </div>
          </div>

          {/* Form Steps */}
          <div className="bg-[#F7F7F7] p-8 md:p-12">
            <AnimatePresence mode="wait">
              {/* Step 1: Trip Details */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl text-[#0C0C0C] mb-6">Trip Details</h2>

                  {/* Charter Type */}
                  <div className="mb-6">
                    <label className="block text-sm text-gray-700 mb-3">Charter Type</label>
                    <div className="grid grid-cols-3 gap-4">
                      {['one-way', 'round-trip', 'multi-leg'].map((type) => (
                        <button
                          key={type}
                          onClick={() => handleChange('charterType', type)}
                          className={`px-4 py-3 border-2 transition-all ${
                            formData.charterType === type
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0C0C0C]'
                              : 'border-gray-300 text-gray-700 hover:border-[#D4AF37]'
                          }`}
                        >
                          {type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Flight Legs */}
                  {formData.legs.map((leg, index) => (
                    <div key={index} className="mb-6 pb-6 border-b border-gray-300">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg text-[#0C0C0C]">
                          {formData.charterType === 'multi-leg' ? `Leg ${index + 1}` : 'Flight Details'}
                        </h3>
                        {formData.charterType === 'multi-leg' && formData.legs.length > 1 && (
                          <button
                            onClick={() => removeLeg(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm text-gray-700 mb-2">From</label>
                          <input
                            type="text"
                            value={leg.from}
                            onChange={(e) => handleLegChange(index, 'from', e.target.value)}
                            placeholder="Departure Airport"
                            className="w-full bg-white border-2 border-gray-300 px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>

                        <div className="relative">
                          <label className="block text-sm text-gray-700 mb-2">To</label>
                          <input
                            type="text"
                            value={leg.to}
                            onChange={(e) => handleLegChange(index, 'to', e.target.value)}
                            placeholder="Destination Airport"
                            className="w-full bg-white border-2 border-gray-300 px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
                          />
                          <button
                            onClick={() => swapLocations(index)}
                            className="absolute right-2 top-10 p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                          >
                            <ArrowLeftRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-sm text-gray-700 mb-2">Date & Time</label>
                          <DateTimePicker
                            value={leg.date && leg.time ? `${leg.date}T${leg.time}` : ''}
                            onChange={(value) => {
                              const [date, time] = value.split('T');
                              handleLegChange(index, 'date', date);
                              handleLegChange(index, 'time', time || '12:00');
                            }}
                            placeholder="Select departure date and time"
                            showTime
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Return Trip Details */}
                  {formData.charterType === 'round-trip' && (
                    <div className="mb-6">
                      <h3 className="text-lg text-[#0C0C0C] mb-4">Return Details</h3>
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">Return Date & Time</label>
                        <DateTimePicker
                          value={formData.returnDate && formData.returnTime ? `${formData.returnDate}T${formData.returnTime}` : ''}
                          onChange={(value) => {
                            const [date, time] = value.split('T');
                            handleChange('returnDate', date);
                            handleChange('returnTime', time || '12:00');
                          }}
                          placeholder="Select return date and time"
                          showTime
                        />
                      </div>
                    </div>
                  )}

                  {/* Add Leg Button */}
                  {formData.charterType === 'multi-leg' && (
                    <button
                      onClick={addLeg}
                      className="flex items-center gap-2 text-[#D4AF37] hover:text-[#D4AF37]/80 mb-6"
                    >
                      <Plus className="w-5 h-5" />
                      Add Another Leg
                    </button>
                  )}

                  <button
                    onClick={nextStep}
                    className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all"
                  >
                    Continue to Aircraft & Service Options
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {/* Step 2: Aircraft & Services */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl text-[#0C0C0C] mb-6">Aircraft & Services</h2>

                  {/* Aircraft Category */}
                  <div className="mb-8">
                    <label className="block text-sm text-gray-700 mb-3">Aircraft Category Preference</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        'Very Light Jet',
                        'Light Jet',
                        'Midsize Jet',
                        'Heavy Jet',
                        'Ultra-Long Range',
                      ].map((category) => (
                        <button
                          key={category}
                          onClick={() => handleChange('aircraftCategory', category)}
                          className={`px-4 py-3 border-2 transition-all text-left ${
                            formData.aircraftCategory === category
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0C0C0C]'
                              : 'border-gray-300 text-gray-700 hover:border-[#D4AF37]'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Add-ons */}
                  <div className="mb-8">
                    <label className="block text-sm text-gray-700 mb-3">Optional Add-ons</label>
                    <div className="space-y-3">
                      {[
                        { key: 'catering', label: 'Inflight Catering' },
                        { key: 'groundTransport', label: 'Ground Transportation' },
                        { key: 'wifi', label: 'Onboard Wi-Fi' },
                        { key: 'concierge', label: 'Concierge Support' },
                      ].map((addon) => (
                        <label
                          key={addon.key}
                          className="flex items-center gap-3 p-4 bg-white border-2 border-gray-300 hover:border-[#D4AF37] cursor-pointer transition-all"
                        >
                          <input
                            type="checkbox"
                            checked={formData.addOns[addon.key as keyof typeof formData.addOns]}
                            onChange={(e) =>
                              handleChange('addOns', {
                                ...formData.addOns,
                                [addon.key]: e.target.checked,
                              })
                            }
                            className="w-5 h-5 text-[#D4AF37]"
                          />
                          <span className="text-gray-700">{addon.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={prevStep}
                      className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all"
                    >
                      Continue to Passenger Details
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Passenger & Special Requirements */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl text-[#0C0C0C] mb-6">Passenger & Special Requirements</h2>

                  {/* Passenger Count */}
                  <div className="mb-6">
                    <label className="block text-sm text-gray-700 mb-3">Number of Passengers</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleChange('passengerCount', Math.max(1, formData.passengerCount - 1))}
                        className="w-12 h-12 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="text-2xl text-[#0C0C0C] w-16 text-center">{formData.passengerCount}</span>
                      <button
                        onClick={() => handleChange('passengerCount', formData.passengerCount + 1)}
                        className="w-12 h-12 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Luggage Count */}
                  <div className="mb-6">
                    <label className="block text-sm text-gray-700 mb-3">Number of Luggage Items</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleChange('luggageCount', Math.max(0, formData.luggageCount - 1))}
                        className="w-12 h-12 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="text-2xl text-[#0C0C0C] w-16 text-center">{formData.luggageCount}</span>
                      <button
                        onClick={() => handleChange('luggageCount', formData.luggageCount + 1)}
                        className="w-12 h-12 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all flex items-center justify-center"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div className="mb-8">
                    <label className="block text-sm text-gray-700 mb-2">Special Requests</label>
                    <textarea
                      value={formData.specialRequests}
                      onChange={(e) => handleChange('specialRequests', e.target.value)}
                      placeholder="Accessibility requirements, pets, dietary restrictions, etc."
                      rows={5}
                      className="w-full bg-white border-2 border-gray-300 px-4 py-3 focus:border-[#D4AF37] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={prevStep}
                      className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all"
                    >
                      Continue to Contact Information
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Contact Information */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl text-[#0C0C0C] mb-6">Contact Information</h2>

                  <div className="space-y-6 mb-8">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-white border-2 border-gray-300 px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-white border-2 border-gray-300 px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Phone Number</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={formData.countryCode}
                          onChange={(e) => handleChange('countryCode', e.target.value)}
                          className="w-20 bg-white border-2 border-gray-300 px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
                        />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="(555) 123-4567"
                          className="flex-1 bg-white border-2 border-gray-300 px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-3">Preferred Contact Method</label>
                      <div className="flex gap-4">
                        {['Call', 'WhatsApp', 'Email'].map((method) => (
                          <button
                            key={method}
                            onClick={() => handleChange('contactMethod', method.toLowerCase())}
                            className={`flex-1 px-4 py-3 border-2 transition-all ${
                              formData.contactMethod === method.toLowerCase()
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0C0C0C]'
                                : 'border-gray-300 text-gray-700 hover:border-[#D4AF37]'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex items-center gap-3 p-4 bg-white border-2 border-gray-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.urgent}
                        onChange={(e) => handleChange('urgent', e.target.checked)}
                        className="w-5 h-5 text-[#D4AF37]"
                      />
                      <span className="text-gray-700">Urgent Request (Priority Concierge Callback)</span>
                    </label>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={prevStep}
                      className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all"
                    >
                      Review Your Request
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 5: Review & Submit */}
              {currentStep === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl text-[#0C0C0C] mb-6">Review Your Request</h2>

                  <div className="bg-white border-2 border-[#D4AF37] p-6 mb-8 space-y-6">
                    {/* Trip Details */}
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg text-[#0C0C0C]">Trip Details</h3>
                        <button onClick={() => setCurrentStep(1)} className="text-[#D4AF37] text-sm hover:underline">
                          Edit
                        </button>
                      </div>
                      <div className="space-y-2 text-gray-700">
                        <p><span className="text-gray-500">Type:</span> {formData.charterType.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</p>
                        {formData.legs.map((leg, index) => (
                          <p key={index}>
                            <span className="text-gray-500">Route {index + 1}:</span> {leg.from} → {leg.to} on {leg.date} at {leg.time}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Aircraft & Services */}
                    <div className="border-t border-gray-200 pt-6">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg text-[#0C0C0C]">Aircraft & Services</h3>
                        <button onClick={() => setCurrentStep(2)} className="text-[#D4AF37] text-sm hover:underline">
                          Edit
                        </button>
                      </div>
                      <div className="space-y-2 text-gray-700">
                        <p><span className="text-gray-500">Aircraft:</span> {formData.aircraftCategory || 'No preference'}</p>
                        <p><span className="text-gray-500">Add-ons:</span> {
                          Object.entries(formData.addOns).filter(([_, v]) => v).map(([k]) => k).join(', ') || 'None'
                        }</p>
                      </div>
                    </div>

                    {/* Passenger Details */}
                    <div className="border-t border-gray-200 pt-6">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg text-[#0C0C0C]">Passenger Details</h3>
                        <button onClick={() => setCurrentStep(3)} className="text-[#D4AF37] text-sm hover:underline">
                          Edit
                        </button>
                      </div>
                      <div className="space-y-2 text-gray-700">
                        <p><span className="text-gray-500">Passengers:</span> {formData.passengerCount}</p>
                        <p><span className="text-gray-500">Luggage:</span> {formData.luggageCount} items</p>
                        {formData.specialRequests && (
                          <p><span className="text-gray-500">Special Requests:</span> {formData.specialRequests}</p>
                        )}
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="border-t border-gray-200 pt-6">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg text-[#0C0C0C]">Contact Information</h3>
                        <button onClick={() => setCurrentStep(4)} className="text-[#D4AF37] text-sm hover:underline">
                          Edit
                        </button>
                      </div>
                      <div className="space-y-2 text-gray-700">
                        <p><span className="text-gray-500">Name:</span> {formData.fullName}</p>
                        <p><span className="text-gray-500">Email:</span> {formData.email}</p>
                        <p><span className="text-gray-500">Phone:</span> {formData.countryCode} {formData.phone}</p>
                        <p><span className="text-gray-500">Contact via:</span> {formData.contactMethod}</p>
                        {formData.urgent && (
                          <p className="text-[#D4AF37]">⚡ Urgent Request - Priority Callback</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={prevStep}
                      className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0C0C0C] py-4 hover:bg-[#D4AF37]/90 transition-all"
                    >
                      <Check className="w-5 h-5" />
                      Submit Request
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h2 className="text-2xl text-[#0C0C0C] mb-4">Thank You!</h2>
            <p className="text-gray-600 mb-6">
              The PexJet Concierge Team will contact you shortly to finalize your booking.
            </p>
            <a
              href="/"
              className="inline-block px-8 py-3 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all"
            >
              Return Home
            </a>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
