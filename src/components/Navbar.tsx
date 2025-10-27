"use client";

import { useState, useEffect } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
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
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState<string | null>(null);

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
          <a href="/" className="flex-shrink-0">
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
                className="relative group"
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
                    
                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg border-t-2 border-[#D4AF37] py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.label}
                          href={subItem.href}
                          className="block px-4 py-2 text-[#0C0C0C] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] transition-colors"
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </div>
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
            
            <a
              href="/quote"
              className="px-6 py-2 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all text-center"
            >
              Request Quote
            </a>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className={`lg:hidden p-2 ${
                  isScrolled ? 'text-[#0C0C0C]' : 'text-white'
                }`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-white p-0">
              <div className="flex flex-col h-full">
                {/* Mobile Navigation Links */}
                <div className="flex-1 overflow-y-auto py-6">
                  <nav className="space-y-1">
                    {navItems.map((item) => (
                      <div key={item.label}>
                        {item.dropdown ? (
                          <div>
                            <button
                              onClick={() =>
                                setMobileActiveDropdown(
                                  mobileActiveDropdown === item.label ? null : item.label
                                )
                              }
                              className="w-full flex items-center justify-between px-6 py-3 text-[#0C0C0C] hover:bg-[#D4AF37]/10 transition-colors"
                            >
                              <span>{item.label}</span>
                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${
                                  mobileActiveDropdown === item.label ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                            {mobileActiveDropdown === item.label && (
                              <div className="bg-[#F7F7F7] py-2">
                                {item.dropdown.map((subItem) => (
                                  <a
                                    key={subItem.label}
                                    href={subItem.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-10 py-2 text-sm text-gray-700 hover:text-[#D4AF37] transition-colors"
                                  >
                                    {subItem.label}
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <a
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-6 py-3 text-[#0C0C0C] hover:bg-[#D4AF37]/10 transition-colors"
                          >
                            {item.label}
                          </a>
                        )}
                      </div>
                    ))}
                  </nav>
                </div>

                {/* CTA Button */}
                <div className="p-6 border-t border-gray-200">
                  <a
                    href="/quote"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full text-center px-6 py-3 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all"
                  >
                    Request Quote
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
