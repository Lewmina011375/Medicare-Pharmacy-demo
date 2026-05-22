import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Health Tips', 'Medicine', 'Wellness', 'News'];
  
  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Health Tips for a Better Life',
      excerpt: 'Discover the top health tips that can transform your daily routine and improve your overall well-being.',
      category: 'Health Tips',
      date: 'May 15, 2026',
      readTime: '5 min read',
      image: '🏥'
    },
    {
      id: 2,
      title: 'Understanding Your Prescriptions: A Complete Guide',
      excerpt: 'Learn how to read and understand your prescriptions to ensure safe and effective medication use.',
      category: 'Medicine',
      date: 'May 12, 2026',
      readTime: '8 min read',
      image: '💊'
    },
    {
      id: 3,
      title: 'The Importance of Mental Health in Modern Life',
      excerpt: 'Explore why mental health awareness is crucial and how you can prioritize your psychological well-being.',
      category: 'Wellness',
      date: 'May 10, 2026',
      readTime: '6 min read',
      image: '🧠'
    },
    {
      id: 4,
      title: 'New Breakthroughs in Diabetes Management',
      excerpt: 'Stay updated with the latest advancements in diabetes treatment and management strategies.',
      category: 'News',
      date: 'May 8, 2026',
      readTime: '4 min read',
      image: '🔬'
    },
    {
      id: 5,
      title: 'Natural Remedies: What Science Says',
      excerpt: 'An evidence-based look at popular natural remedies and their effectiveness for common ailments.',
      category: 'Health Tips',
      date: 'May 5, 2026',
      readTime: '7 min read',
      image: '🌿'
    },
    {
      id: 6,
      title: 'Building a Strong Immune System',
      excerpt: 'Practical tips and lifestyle changes to boost your immune system and stay healthy year-round.',
      category: 'Wellness',
      date: 'May 3, 2026',
      readTime: '5 min read',
      image: '💪'
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="mb-4 text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Health Blog</h1>
        <p className="mb-12 text-gray-600">Stay informed with the latest health tips, medical news, and wellness advice.</p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-8 flex flex-wrap gap-3"
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                : 'bg-white/80 backdrop-blur-sm text-gray-700 border border-gray-200/50 hover:border-primary-300 hover:text-primary-600'
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Featured Post */}
      {filteredPosts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 rounded-2xl border border-gray-200/50 bg-gradient-to-br from-primary-50 to-primary-100/50 p-8 shadow-xl shadow-gray-200/50"
        >
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex h-64 items-center justify-center rounded-2xl bg-white/80 backdrop-blur-sm text-8xl shadow-lg">
              {filteredPosts[0].image}
            </div>
            <div className="flex flex-col justify-center">
              <span className="mb-3 inline-flex w-fit rounded-full bg-primary-500 px-3 py-1 text-xs font-semibold text-white">
                Featured
              </span>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">{filteredPosts[0].title}</h2>
              <p className="mb-4 text-gray-600">{filteredPosts[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{filteredPosts[0].date}</span>
                <span>•</span>
                <span>{filteredPosts[0].readTime}</span>
              </div>
              <button 
                onClick={() => alert(`Full Article: ${filteredPosts[0].title}\n\n${filteredPosts[0].excerpt}\n\nThis is a demo. In a real application, this would navigate to a detailed blog post page.`)}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5"
              >
                Read More
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Blog Posts Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredPosts.slice(1).map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            className="group overflow-hidden rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-1"
          >
            <div className="flex h-48 items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100/50 text-6xl">
              {post.image}
            </div>
            <div className="p-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-600">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500">{post.readTime}</span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition">
                {post.title}
              </h3>
              <p className="mb-4 text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{post.date}</span>
                <button 
                  onClick={() => alert(`Full Article: ${post.title}\n\n${post.excerpt}\n\nThis is a demo. In a real application, this would navigate to a detailed blog post page.`)}
                  className="font-semibold text-primary-600 hover:text-primary-700 transition"
                >
                  Read →
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Newsletter Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12 rounded-2xl border border-gray-200/50 bg-gradient-to-br from-primary-500 to-primary-600 p-8 shadow-xl shadow-primary-500/30"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white">Subscribe to Our Newsletter</h3>
          <p className="mt-2 text-white/90">Get the latest health tips and news delivered to your inbox.</p>
          <div className="mt-6 flex max-w-md mx-auto gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl border-0 bg-white/20 px-4 py-3 text-sm text-white placeholder-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-600 shadow-lg transition hover:shadow-xl hover:-translate-y-0.5">
              Subscribe
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Blog;
