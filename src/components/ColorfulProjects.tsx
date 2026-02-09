'use client'

import { ExternalLink, Github, Star, Eye } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern online store with shopping cart, payments, and admin dashboard.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'MongoDB'],
    color: 'from-purple-500 to-pink-500',
    github: '#',
    live: '#',
    stars: 42,
    views: 1200,
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative task management with real-time updates and drag & drop.',
    tags: ['React', 'Firebase', 'Tailwind', 'Node.js'],
    color: 'from-blue-500 to-cyan-500',
    github: '#',
    live: '#',
    stars: 89,
    views: 2500,
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Beautiful weather application with forecasts, maps, and alerts.',
    tags: ['Next.js', 'OpenWeather', 'Chart.js', 'API'],
    color: 'from-orange-500 to-yellow-500',
    github: '#',
    live: '#',
    stars: 156,
    views: 5400,
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'Modern portfolio with animations, dark mode, and responsive design.',
    tags: ['Next.js', 'Tailwind', 'Framer Motion', 'Responsive'],
    color: 'from-green-500 to-emerald-500',
    github: '#',
    live: '#',
    stars: 67,
    views: 3100,
  },
]

export default function ColorfulProjects() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50/50 via-white to-blue-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Featured <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A showcase of my recent work, built with modern technologies and best practices
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              {/* Number badge */}
              <div className={`absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br ${project.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                {project.id}
              </div>

              {/* Title & Description */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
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
                    className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Star size={18} className="text-yellow-500" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {project.stars}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Eye size={18} className="text-blue-500" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {project.views}
                    </span>
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center space-x-4">
                <a
                  href={project.github}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-gray-900 dark:bg-gray-700 text-white hover:bg-gray-800 dark:hover:bg-gray-600 transition-all"
                >
                  <Github size={18} />
                  <span>Code</span>
                </a>
                <a
                  href={project.live}
                  className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-gradient-to-r ${project.color} text-white hover:shadow-xl transition-all`}
                >
                  <ExternalLink size={18} />
                  <span>Live Demo</span>
                </a>
              </div>

              {/* Gradient border on hover */}
              <div className={`absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gradient-to-r ${project.color} transition-all duration-300 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="group px-8 py-4 rounded-2xl border-2 border-purple-300 dark:border-purple-700 text-purple-600 dark:text-purple-400 font-bold text-lg hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 transition-all">
            <span className="group-hover:scale-105 transition-transform inline-block">
              View All Projects →
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}