"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plane, 
  Calendar, 
  Users, 
  Mail, 
  FileText, 
  Menu,
  X,
  Plus,
  Edit,
  Trash2,
  Search,
  LogOut
} from 'lucide-react';
import { Badge } from '../components/ui/badge';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../components/ui/pagination';
import logoBlackGold from 'figma:asset/1a1a0fb1eee7d250a5699b4ce143b5906f6e595d.png';

type ActiveSection = 'fleet' | 'empty-leg' | 'membership' | 'contact' | 'quotes';

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('quotes');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems = [
    { id: 'quotes' as ActiveSection, label: 'Quote Requests', icon: FileText },
    { id: 'fleet' as ActiveSection, label: 'Fleet Management', icon: Plane },
    { id: 'empty-leg' as ActiveSection, label: 'Empty Leg Deals', icon: Calendar },
    { id: 'membership' as ActiveSection, label: 'Membership', icon: Users },
    { id: 'contact' as ActiveSection, label: 'Contact Submissions', icon: Mail },
  ];

  const handleLogout = () => {
    window.location.href = '/admin';
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] flex">
      {/* Sidebar */}
      <aside
        className={`bg-[#0C0C0C] text-white transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0'
        } overflow-hidden`}
      >
        <div className="p-6 border-b border-gray-800">
          <img src={logoBlackGold} alt="PexJet" className="h-8" />
          <p className="text-gray-400 text-sm mt-2">Admin Portal</p>
        </div>

        <nav className="p-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-2 transition-all text-left ${
                activeSection === item.id
                  ? 'bg-[#D4AF37] text-[#0C0C0C]'
                  : 'text-gray-400 hover:bg-gray-900 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-900 hover:text-white transition-all text-left"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <h1 className="text-2xl text-[#0C0C0C]">
                {menuItems.find((item) => item.id === activeSection)?.label}
              </h1>
            </div>
            <div className="text-sm text-gray-600">Admin Dashboard</div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-6">
          {activeSection === 'quotes' && <QuoteManagement />}
          {activeSection === 'fleet' && <FleetManagement />}
          {activeSection === 'empty-leg' && <EmptyLegManagement />}
          {activeSection === 'membership' && <MembershipManagement />}
          {activeSection === 'contact' && <ContactManagement />}
        </main>
      </div>
    </div>
  );
}

// Quote Management Component
function QuoteManagement() {
  const [currentPage, setCurrentPage] = useState(1);
  const quotes = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john@example.com',
      route: 'Lagos → London',
      date: '2025-11-15',
      status: 'new',
      aircraft: 'Gulfstream G650',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      route: 'New York → Miami',
      date: '2025-11-18',
      status: 'contacted',
      aircraft: 'Citation X',
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael@example.com',
      route: 'Dubai → Paris',
      date: '2025-11-20',
      status: 'quote-sent',
      aircraft: 'Global 7500',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800';
      case 'contacted':
        return 'bg-yellow-100 text-yellow-800';
      case 'quote-sent':
        return 'bg-purple-100 text-purple-800';
      case 'booked':
        return 'bg-green-100 text-green-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      {/* Search Bar */}
      <div className="mb-6 flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search quotes..."
            className="w-full bg-white border-2 border-gray-300 pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-[#D4AF37] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#0C0C0C] text-white">
            <tr>
              <th className="px-6 py-4 text-left">ID</th>
              <th className="px-6 py-4 text-left">Client</th>
              <th className="px-6 py-4 text-left">Route</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-left">Aircraft</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((quote) => (
              <tr key={quote.id} className="border-b border-gray-200 hover:bg-[#F7F7F7]">
                <td className="px-6 py-4">#{quote.id}</td>
                <td className="px-6 py-4">
                  <div>
                    <div className="text-[#0C0C0C]">{quote.name}</div>
                    <div className="text-sm text-gray-500">{quote.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4">{quote.route}</td>
                <td className="px-6 py-4">{quote.date}</td>
                <td className="px-6 py-4">{quote.aircraft}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs ${getStatusColor(quote.status)}`}>
                    {quote.status.replace('-', ' ').toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-6">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" className="hover:bg-[#D4AF37] hover:text-white" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive className="bg-[#D4AF37] text-white">
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" className="hover:bg-[#D4AF37] hover:text-white" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

// Fleet Management Component
function FleetManagement() {
  return (
    <div>
      <div className="mb-6">
        <button className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all">
          <Plus className="w-5 h-5" />
          Add New Aircraft
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border-2 border-[#D4AF37] overflow-hidden">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-4">
              <h3 className="text-lg text-[#0C0C0C] mb-2">Gulfstream G650</h3>
              <p className="text-sm text-gray-600 mb-4">Ultra Long Range • 14 Passengers</p>
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all text-center">
                  Edit
                </button>
                <button className="px-4 py-2 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all text-center">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Empty Leg Management Component
function EmptyLegManagement() {
  return (
    <div>
      <div className="mb-6">
        <button className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37]/90 transition-all">
          <Plus className="w-5 h-5" />
          Add Empty Leg Deal
        </button>
      </div>

      <div className="bg-white border-2 border-[#D4AF37] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#0C0C0C] text-white">
            <tr>
              <th className="px-6 py-4 text-left">Route</th>
              <th className="px-6 py-4 text-left">Date & Time</th>
              <th className="px-6 py-4 text-left">Aircraft</th>
              <th className="px-6 py-4 text-left">Price</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i} className="border-b border-gray-200 hover:bg-[#F7F7F7]">
                <td className="px-6 py-4">Lagos → London</td>
                <td className="px-6 py-4">Nov 15, 2025 14:30</td>
                <td className="px-6 py-4">Gulfstream G650</td>
                <td className="px-6 py-4">$42,500</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs">PUBLISHED</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Membership Management Component
function MembershipManagement() {
  return (
    <div>
      <div className="bg-white border-2 border-[#D4AF37] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#0C0C0C] text-white">
            <tr>
              <th className="px-6 py-4 text-left">Member Name</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Phone</th>
              <th className="px-6 py-4 text-left">Tier</th>
              <th className="px-6 py-4 text-left">Join Date</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i} className="border-b border-gray-200 hover:bg-[#F7F7F7]">
                <td className="px-6 py-4">John Doe</td>
                <td className="px-6 py-4">john@example.com</td>
                <td className="px-6 py-4">+1 (555) 123-4567</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#0C0C0C] text-xs">PLATINUM</span>
                </td>
                <td className="px-6 py-4">Jan 1, 2025</td>
                <td className="px-6 py-4">
                  <button className="px-4 py-2 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all text-center">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Contact Management Component
function ContactManagement() {
  return (
    <div>
      <div className="bg-white border-2 border-[#D4AF37] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#0C0C0C] text-white">
            <tr>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Subject</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i} className="border-b border-gray-200 hover:bg-[#F7F7F7]">
                <td className="px-6 py-4">Jane Smith</td>
                <td className="px-6 py-4">jane@example.com</td>
                <td className="px-6 py-4">Flight Inquiry</td>
                <td className="px-6 py-4">Oct 27, 2025</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs">PENDING</span>
                </td>
                <td className="px-6 py-4">
                  <button className="px-4 py-2 border-2 border-[#D4AF37] text-[#0C0C0C] hover:bg-[#D4AF37] hover:text-white transition-all text-center">
                    Mark Handled
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
