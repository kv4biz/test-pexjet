"use client";

import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const relatedPosts = [
  {
    id: 2,
    title: 'Top 10 Luxury Destinations Accessible by Private Jet',
    image: 'https://images.unsplash.com/photo-1614088459293-5669fadc3448?w=600&q=80',
    date: 'October 10, 2025',
  },
  {
    id: 3,
    title: 'Understanding Empty Leg Flights: A Smart Travelers Guide',
    image: 'https://images.unsplash.com/photo-1636189395447-0b8c1390b869?w=600&q=80',
    date: 'October 5, 2025',
  },
  {
    id: 4,
    title: 'The Art of Luxury Travel: Curating the Perfect Flight Experience',
    image: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=600&q=80',
    date: 'September 28, 2025',
  },
];

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Banner Image */}
      <div className="relative h-[60vh] overflow-hidden mt-20">
        <img
          src="https://images.unsplash.com/photo-1706733414002-f913d5c92882?w=1920&q=80"
          alt="Blog Post"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      {/* Article Content */}
      <article className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category Badge */}
            <span className="inline-block px-4 py-1 bg-[#D4AF37] text-[#0C0C0C] text-sm mb-6">
              Industry Insights
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl text-[#0C0C0C] mb-6">
              The Future of Private Aviation: Trends to Watch in 2025
            </h1>

            {/* Meta Info */}
            <div className="flex items-center gap-6 text-gray-600 pb-8 mb-8 border-b-2 border-gray-200">
              <div>By Sarah Mitchell</div>
              <div>•</div>
              <div>October 15, 2025</div>
              <div>•</div>
              <div>8 min read</div>
            </div>

            {/* Article Body */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                The private aviation industry is experiencing a renaissance. As we move through
                2025, several transformative trends are reshaping how we think about luxury air
                travel. From cutting-edge sustainability initiatives to revolutionary
                technological advancements, the future of private aviation has never looked more
                exciting.
              </p>

              <h2 className="text-3xl text-[#0C0C0C] mt-12 mb-6">
                Sustainable Aviation Fuel (SAF): The Green Revolution
              </h2>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Perhaps the most significant shift in private aviation is the industry-wide
                adoption of Sustainable Aviation Fuel. Major operators, including PexJet, have
                committed to reducing carbon emissions by 50% by 2030. SAF, produced from
                renewable resources like waste oils and agricultural residues, can reduce
                lifecycle carbon emissions by up to 80% compared to traditional jet fuel.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                This isn't just about environmental responsibility—it's about meeting the
                expectations of a new generation of travelers who demand luxury without
                compromise. Our clients increasingly want to know their carbon footprint, and
                we're proud to offer comprehensive carbon offset programs alongside SAF options.
              </p>

              <h2 className="text-3xl text-[#0C0C0C] mt-12 mb-6">
                AI-Powered Flight Planning and Optimization
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Artificial intelligence is revolutionizing flight operations. Advanced algorithms
                now analyze weather patterns, air traffic, and fuel efficiency in real-time,
                creating optimal flight paths that save time and reduce costs. At PexJet, our
                AI-powered systems can adjust routes dynamically, ensuring you always have the
                smoothest, most efficient journey possible.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                This technology extends to predictive maintenance as well. By analyzing thousands
                of data points from each flight, AI systems can predict potential issues before
                they occur, enhancing safety and reducing unexpected delays.
              </p>

              <h2 className="text-3xl text-[#0C0C0C] mt-12 mb-6">
                The Rise of Electric and Hybrid Aircraft
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                While fully electric long-range jets are still on the horizon, hybrid-electric
                aircraft are becoming a reality for short to medium-range flights. Companies like
                Eviation and Heart Aerospace are developing electric aircraft that could
                revolutionize regional private aviation within the next five years.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                PexJet is actively monitoring these developments and has committed to
                incorporating electric aircraft into our fleet as soon as they meet our rigorous
                safety and performance standards. The prospect of nearly silent, zero-emission
                flights is truly exciting.
              </p>

              <h2 className="text-3xl text-[#0C0C0C] mt-12 mb-6">
                Enhanced Connectivity and In-Flight Experience
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Today's private jet travelers expect the same high-speed connectivity in the air
                as they have on the ground. Satellite-based internet systems now provide
                streaming-quality bandwidth at 40,000 feet, enabling video conferences, content
                streaming, and real-time collaboration.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                But connectivity is just the beginning. Modern aircraft feature advanced cabin
                management systems that allow passengers to control lighting, temperature,
                entertainment, and window shading from their smartphones. Some operators are even
                experimenting with virtual reality experiences and immersive entertainment
                systems.
              </p>

              <h2 className="text-3xl text-[#0C0C0C] mt-12 mb-6">Looking Ahead</h2>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                The future of private aviation is about more than just getting from point A to
                point B—it's about creating sustainable, personalized, and technologically
                advanced experiences that set new standards for luxury travel. At PexJet, we're
                committed to staying at the forefront of these innovations while maintaining the
                timeless values of safety, service, and sophistication that our clients expect.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed">
                As these trends continue to evolve, one thing remains constant: our dedication to
                providing the finest private aviation experience possible. The sky isn't the
                limit—it's just the beginning.
              </p>
            </div>
          </motion.div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-16 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#0C0C0C] mb-10 text-center">Related Articles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((post) => (
              <motion.a
                key={post.id}
                href={`/blog/${post.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group bg-white overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                  <h3 className="text-lg text-[#0C0C0C] group-hover:text-[#D4AF37] transition-colors">
                    {post.title}
                  </h3>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
