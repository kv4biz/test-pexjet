"use client";

import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoBlackGold from 'figma:asset/1a1a0fb1eee7d250a5699b4ce143b5906f6e595d.png';
import logoWhiteGold from 'figma:asset/4926e1d36cc7ec4dce18c5e1b4688a9a9a00199c.png';

interface NavItem {
  label: string;
  href?: string;
  dropdown?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: 'Fleets', href: '/fleet' },
  {
    label: 'Services',
    dropdown: [
      { label: 'Charter Service', href: '/services#charter' },
      { label: 'Inflight Catering', href: '/services#catering' },
      { label: 'Empty Leg Services', href: '/services#empty-leg' },
      { label: 'Group/Corporate Flights', href: '/services#corporate' },
      { label: 'Cargo Services', href: '/services#cargo' },
    ],
  },
  {
    label: 'Membership',
    dropdown: [
      { label: 'PexJet Membership', href: '/membership#membership' },
      { label: 'Membership Benefits', href: '/membership#benefits' },
    ],
  },
  {
    label: 'About',
    dropdown: [
      { label: 'Our Company', href: '/about#company' },
      { label: 'Safety', href: '/about#safety' },
      { label: 'Experience', href: '/about#experience' },
      { label: 'Executive Committee', href: '/about#executive' },
      { label: 'Career', href: '/about#career' },
    ],
  },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex-shrink-0">
            <img
              src={isScrolled ? logoBlackGold : logoWhiteGold}
              alt="PexJet"
              className="h-8 md:h-10 w-auto transition-all duration-300"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <div>
                    <button
                      className={`flex items-center gap-1 transition-colors ${
                        isScrolled
                          ? 'text-[#0C0C0C] hover:text-[#D4AF37]'
                          : 'text-white hover:text-[#D4AF37]'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg border border-gray-100"
                        >
                          {item.dropdown.map((dropItem) => (
                            <a
                              key={dropItem.label}
                              href={dropItem.href}
                              className="block px-4 py-3 text-[#0C0C0C] hover:bg-[#F7F7F7] hover:text-[#D4AF37] transition-colors border-b border-gray-50 last:border-b-0"
                            >
                              {dropItem.label}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className={`transition-colors ${
                      isScrolled
                        ? 'text-[#0C0C0C] hover:text-[#D4AF37]'
                        : 'text-white hover:text-[#D4AF37]'
                    }`}
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Request Quote Button */}
          <div className="hidden lg:block">
            <a
              href="#quote"
              className={`px-6 py-2.5 border-2 transition-all ${
                isScrolled
                  ? 'border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white'
                  : 'border-[#D4AF37] text-white hover:bg-[#D4AF37]'
              }`}
            >
              Request Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors ${
              isScrolled ? 'text-[#0C0C0C]' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-[#0C0C0C] shadow-2xl lg:hidden overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-end items-center mb-8">
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <a
                  href="/"
                  className="block text-white hover:text-[#D4AF37] py-2 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </a>
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() =>
                            setActiveDropdown(
                              activeDropdown === item.label ? null : item.label
                            )
                          }
                          className="flex items-center justify-between w-full text-white py-2"
                        >
                          {item.label}
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              activeDropdown === item.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="pl-4 space-y-2 mt-2"
                            >
                              {item.dropdown.map((dropItem) => (
                                <a
                                  key={dropItem.label}
                                  href={dropItem.href}
                                  className="block text-gray-300 hover:text-[#D4AF37] py-2 transition-colors"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {dropItem.label}
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        className="block text-white hover:text-[#D4AF37] py-2 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                ))}

                <a
                  href="#quote"
                  className="block w-full text-center px-6 py-3 border-2 border-[#D4AF37] text-white hover:bg-[#D4AF37] transition-all mt-6"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Request Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
