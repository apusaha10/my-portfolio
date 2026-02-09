'use client'

import { ExternalLink, Github, Star, Eye, Filter } from 'lucide-react'
import { useState } from 'react'

const allProjects = [
  {
    id: 1,
    title: 'Neon Dashboard',
    description: 'A vibrant admin dashboard with real-time analytics',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'D3.js'],
    color: 'from-purple-500 to-pink-500',
    github: '#',
    live: '#',
    stars: 42,
    views: 1200,
    category: 'web',
  },
  {
    id: 2,
    title: 'Color Palette Generator',
    description: 'AI-powered color palette generator for designers',
    tags: ['React', 'OpenAI', 'Canvas'],
    color: 'from-blue-500 to-cyan-500',
    github: '#',
    live: '#',
    stars: 89,
    views: 2500,
    category: 'ai',
  },
  {
    id: 3,
    title: 'Anime Streaming Platform',
    description: 'Modern streaming platform with recommendation engine',
    tags: ['Next.js', 'GraphQL', 'PostgreSQL'],
    color: 'from-orange-500 to-red-500',
    github: '#',
    live: '#',
    stars: 156,
    views: 5400,
    category: 'web',
  },
  {
    id: 4,
    title: 'AR Shopping Experience',
    description: 'Augmented Reality shopping app for fashion',
    tags: ['Three.js', 'WebGL', 'Node.js'],
    color: 'from-green-500 to-emerald-500',
    github: '#',
    live: '#',
    stars: 67,
    views: 3100,
    category: 'ar',
  },
]

const categories = ['All', 'Web', 'AI', 'Mobile', 'AR']

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects = selectedCategory === 'All' 
    ? allProjects 
    : allProjects.filter(project => 
        project.category.toLowerCase() === selectedCategory.toLowerCase()
      )

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A collection of my work, showcasing different technologies and creative solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <Filter size={20} />
            <span className="font-medium">Filter:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gradient-to-r from-white/10 to-white/5 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative"
            >
              {/* Glow effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.color} rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000`}></div>
              
              <div className="relative glass-effect rounded-3xl p-6 backdrop-blur-sm h-full">
                {/* Project header */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-gradient-to-r from-white/20 to-white/5 backdrop-blur-sm text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <Star size={18} className="text-yellow-500" />
                      <span className="text-gray-700 dark:text-gray-300">{project.stars}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Eye size={18} className="text-blue-500" />
                      <span className="text-gray-700 dark:text-gray-300">{project.views}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-700 dark:text-purple-300 text-sm font-medium">
                    {project.category.toUpperCase()}
                  </span>
                </div>

                {/* Links */}
                <div className="flex items-center space-x-4">
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-800 dark:to-gray-900 text-white hover:shadow-lg transition-all"
                  >
                    <Github size={18} />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.live}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-gradient-to-r ${project.color} text-white hover:shadow-xl transition-all transform hover:-translate-y-0.5`}
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20">
          <div className="glass-effect rounded-3xl p-8 backdrop-blur-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: allProjects.length, label: 'Total Projects', color: 'text-purple-500' },
                { value: allProjects.reduce((sum, p) => sum + p.stars, 0), label: 'Total Stars', color: 'text-pink-500' },
                { value: allProjects.reduce((sum, p) => sum + p.views, 0), label: 'Total Views', color: 'text-blue-500' },
                { value: '∞', label: 'More Coming', color: 'text-cyan-500' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value.toLocaleString()}</div>
                  <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}