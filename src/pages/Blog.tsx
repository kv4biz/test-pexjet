"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../components/ui/pagination';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface BlogPost {
  id: number;
  title: string;
  snippet: string;
  category: string;
  date: string;
  image: string;
  author: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'The Future of Private Aviation: Trends to Watch in 2025',
    snippet: 'Discover the latest innovations shaping the private jet industry, from sustainable aviation fuels to AI-powered flight planning.',
    category: 'Industry Insights',
    date: 'October 15, 2025',
    image: 'https://images.unsplash.com/photo-1706733414002-f913d5c92882?w=800&q=80',
    author: 'Sarah Mitchell',
  },
  {
    id: 2,
    title: 'Top 10 Luxury Destinations Accessible by Private Jet',
    snippet: 'Explore exclusive destinations that are best experienced via private aviation, from secluded islands to mountain retreats.',
    category: 'Travel',
    date: 'October 10, 2025',
    image: 'https://images.unsplash.com/photo-1614088459293-5669fadc3448?w=800&q=80',
    author: 'Marcus Chen',
  },
  {
    id: 3,
    title: 'Understanding Empty Leg Flights: A Smart Travelers Guide',
    snippet: 'Learn how to take advantage of empty leg flights and save significantly while enjoying the same luxury experience.',
    category: 'Tips & Guides',
    date: 'October 5, 2025',
    image: 'https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=800&q=80',
    author: 'Victoria Laurent',
  },
  {
    id: 4,
    title: 'The Art of Luxury Travel: Curating the Perfect Flight Experience',
    snippet: 'From custom catering to personalized cabin configurations, discover how to create an unforgettable journey.',
    category: 'Lifestyle',
    date: 'September 28, 2025',
    image: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=800&q=80',
    author: 'Elena Rodriguez',
  },
  {
    id: 5,
    title: 'Safety First: What Makes PexJet\'s Standards Exceptional',
    snippet: 'An inside look at our comprehensive safety protocols and what sets our maintenance program apart.',
    category: 'Safety',
    date: 'September 20, 2025',
    image: 'https://images.unsplash.com/photo-1716640667288-21b7cc937f96?w=800&q=80',
    author: 'Captain James Walker',
  },
  {
    id: 6,
    title: 'Business Aviation: Maximizing Productivity in the Sky',
    snippet: 'How corporate executives are using private jets as mobile offices to stay ahead in the global business landscape.',
    category: 'Business',
    date: 'September 15, 2025',
    image: 'https://images.unsplash.com/photo-1583169327375-a5078762c09c?w=800&q=80',
    author: 'David Thompson',
  },
];

export default function Blog() {
  const [currentPage, setCurrentPage] = useState(1);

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
            <h1 className="text-5xl md:text-6xl text-white mb-4">PexJet Journal</h1>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6" />
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Insights, stories, and updates from the world of luxury private aviation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.a
                key={post.id}
                href={`/blog/${post.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white border-2 border-transparent hover:border-[#D4AF37] transition-all overflow-hidden"
              >
                {/* Featured Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#D4AF37] text-[#0C0C0C] text-sm">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-3">{post.date}</div>
                  <h2 className="text-xl text-[#0C0C0C] mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">{post.snippet}</p>
                  <div className="text-sm text-gray-500">By {post.author}</div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16">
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
                  <PaginationLink 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); setCurrentPage(2); }}
                    isActive={currentPage === 2}
                    className={currentPage === 2 ? 'bg-[#D4AF37] text-white' : 'hover:bg-[#D4AF37] hover:text-white'}
                  >
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); setCurrentPage(3); }}
                    isActive={currentPage === 3}
                    className={currentPage === 3 ? 'bg-[#D4AF37] text-white' : 'hover:bg-[#D4AF37] hover:text-white'}
                  >
                    3
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < 3) setCurrentPage(currentPage + 1);
                    }}
                    className={currentPage === 3 ? 'pointer-events-none opacity-50' : 'hover:bg-[#D4AF37] hover:text-white'}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
