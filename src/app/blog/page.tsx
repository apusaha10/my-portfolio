'use client'

import { Calendar, Clock, ArrowRight, BookOpen, Tag } from 'lucide-react'

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: 'Building Scalable Next.js Applications',
      excerpt: 'Learn how to structure large-scale Next.js projects for maintainability and performance.',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Next.js',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      title: 'TypeScript Best Practices',
      excerpt: 'Essential TypeScript patterns and practices for safer and more maintainable code.',
      date: '2024-01-10',
      readTime: '6 min read',
      category: 'TypeScript',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 3,
      title: 'Modern CSS with Tailwind',
      excerpt: 'How to leverage Tailwind CSS for rapid and consistent UI development.',
      date: '2024-01-05',
      readTime: '5 min read',
      category: 'CSS',
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      title: 'React Performance Optimization',
      excerpt: 'Advanced techniques to optimize React applications for better user experience.',
      date: '2024-01-20',
      readTime: '10 min read',
      category: 'React',
      color: 'from-orange-500 to-yellow-500',
    },
    {
      id: 5,
      title: 'Building REST APIs with Node.js',
      excerpt: 'Complete guide to building scalable and secure REST APIs using Node.js.',
      date: '2024-01-18',
      readTime: '12 min read',
      category: 'Node.js',
      color: 'from-red-500 to-pink-500',
    },
    {
      id: 6,
      title: 'UI/UX Design Principles',
      excerpt: 'Fundamental design principles for creating beautiful and functional interfaces.',
      date: '2024-01-12',
      readTime: '7 min read',
      category: 'Design',
      color: 'from-indigo-500 to-purple-500',
    },
  ]

  const categories = ['All', 'Next.js', 'React', 'TypeScript', 'CSS', 'Node.js', 'Design']

  return (
    <div className="pt-24 pb-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-pink-50/30 dark:from-gray-900 dark:via-blue-900/10 dark:to-gray-900"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 border border-purple-200/50 dark:border-purple-800/50 mb-6">
            <BookOpen className="text-purple-500" size={16} />
            <span className="text-sm font-medium gradient-text">
              Latest Articles
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Blog & <span className="gradient-text">Articles</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Sharing knowledge and insights about web development, design, and modern technologies
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                category === 'All'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gradient-to-r from-white/10 to-white/5 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
            
            <div className="relative glass-effect rounded-3xl p-8 md:p-12 backdrop-blur-sm">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Featured Image */}
                <div className="lg:w-2/5">
                  <div className="h-64 md:h-80 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <BookOpen size={48} className="mx-auto mb-4 opacity-80" />
                      <span className="text-lg font-bold">Featured Article</span>
                    </div>
                  </div>
                </div>

                {/* Featured Content */}
                <div className="lg:w-3/5">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-700 dark:text-purple-300 text-sm font-medium">
                      Featured
                    </span>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <Calendar size={16} />
                      <span className="text-sm">Jan 25, 2024</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <Clock size={16} />
                      <span className="text-sm">10 min read</span>
                    </div>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    The Future of Web Development in 2024
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                    Exploring the latest trends, tools, and technologies that will shape web development in the coming year. From AI integration to performance optimization.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Web Development', 'Trends', 'AI', 'Performance'].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-gradient-to-r from-white/20 to-white/5 backdrop-blur-sm text-sm font-medium flex items-center"
                      >
                        <Tag size={12} className="mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button className="group inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-xl transition-all">
                    Read Full Article
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {posts.map((post) => (
            <div
              key={post.id}
              className="group relative"
            >
              {/* Glow effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${post.color} rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000`}></div>
              
              <div className="relative glass-effect rounded-3xl overflow-hidden backdrop-blur-sm h-full">
                {/* Category badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${post.color} bg-opacity-90 text-white text-sm font-medium`}>
                    {post.category}
                  </span>
                </div>
                
                {/* Post image */}
                <div className={`h-48 ${post.color} opacity-80`}>
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen className="text-white opacity-60" size={40} />
                  </div>
                </div>
                
                {/* Post content */}
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                      <Calendar size={14} />
                      <span className="text-sm">{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                      <Clock size={14} />
                      <span className="text-sm">{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {post.excerpt}
                  </p>
                  
                  <button className="group inline-flex items-center text-purple-600 dark:text-purple-400 font-medium hover:text-purple-700 dark:hover:text-purple-300">
                    Read More
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass-effect rounded-3xl p-8 md:p-12 backdrop-blur-sm mb-12">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Subscribe to Newsletter
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Get the latest articles, tutorials, and resources delivered to your inbox
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-xl transition-all"
              >
                Subscribe
              </button>
            </form>
            
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-4">
          <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-white/10 to-white/5 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 transition-all">
            ← Previous
          </button>
          
          <div className="flex items-center space-x-2">
            {[1, 2, 3, '...', 8].map((page, index) => (
              <button
                key={index}
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  page === 1
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-gradient-to-r from-white/10 to-white/5 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          
          <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-white/10 to-white/5 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 transition-all">
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}