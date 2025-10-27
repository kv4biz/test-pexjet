"use client";

import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import logoWhiteGold from 'figma:asset/4926e1d36cc7ec4dce18c5e1b4688a9a9a00199c.png';

const footerLinks = {
  Services: [
    { label: 'Charter Service', href: '/services#charter' },
    { label: 'Inflight Catering', href: '/services#catering' },
    { label: 'Empty Leg Services', href: '/services#empty-leg' },
    { label: 'Group/Corporate Flights', href: '/services#corporate' },
    { label: 'Cargo Services', href: '/services#cargo' },
  ],
  Membership: [
    { label: 'PexJet Membership', href: '/membership#membership' },
    { label: 'Membership Benefits', href: '/membership#benefits' },
  ],
  Company: [
    { label: 'About Us', href: '/about#company' },
    { label: 'Safety', href: '/about#safety' },
    { label: 'Experience', href: '/about#experience' },
    { label: 'Executive Committee', href: '/about#executive' },
    { label: 'Career', href: '/about#career' },
  ],
  Resources: [
    { label: 'Fleet', href: '/fleet' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0C0C0C] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <img src={logoWhiteGold} alt="PexJet" className="h-10 w-auto mb-4" />
            <p className="text-gray-400 mb-6 max-w-xs">
              Redefining luxury private jet travel with unmatched service, safety, and
              sophistication.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>123 Aviation Blvd, Suite 500<br />New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-[#D4AF37] transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a
                  href="mailto:info@pexjet.com"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  info@pexjet.com
                </a>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-[#D4AF37] mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2025 PexJet. All rights reserved. Luxury Private Jet Charter Services.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6 text-sm">
            <a href="#privacy" className="text-gray-500 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-gray-700">|</span>
            <a href="#terms" className="text-gray-500 hover:text-white transition-colors">
              Terms of Service
            </a>
            <span className="text-gray-700">|</span>
            <a href="#cookies" className="text-gray-500 hover:text-white transition-colors">
              Cookie Policy
            </a>
            <span className="text-gray-700">|</span>
            <a href="/admin" className="text-gray-500 hover:text-[#D4AF37] transition-colors">
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
