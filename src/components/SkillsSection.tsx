'use client'

import { Code2, Palette, Database, Cloud, Smartphone, Zap } from 'lucide-react'
import { useState } from 'react'

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Code2 className="text-purple-500" size={24} />,
    skills: [
      { name: 'React', level: 95, color: 'from-blue-500 to-cyan-500' },
      { name: 'Next.js', level: 90, color: 'from-gray-800 to-gray-900' },
      { name: 'TypeScript', level: 88, color: 'from-blue-600 to-blue-400' },
      { name: 'Tailwind CSS', level: 92, color: 'from-teal-500 to-cyan-500' },
    ],
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    title: 'UI/UX Design',
    icon: <Palette className="text-pink-500" size={24} />,
    skills: [
      { name: 'Figma', level: 85, color: 'from-pink-500 to-rose-500' },
      { name: 'Prototyping', level: 80, color: 'from-orange-500 to-yellow-500' },
      { name: 'Wireframing', level: 88, color: 'from-green-500 to-emerald-500' },
      { name: 'Design Systems', level: 75, color: 'from-purple-500 to-violet-500' },
    ],
    gradient: 'from-pink-500/20 to-rose-500/20',
  },
  {
    title: 'Backend Development',
    icon: <Database className="text-blue-500" size={24} />,
    skills: [
      { name: 'Node.js', level: 85, color: 'from-green-500 to-emerald-500' },
      { name: 'Express', level: 80, color: 'from-gray-700 to-gray-900' },
      { name: 'MongoDB', level: 78, color: 'from-green-600 to-green-400' },
      { name: 'PostgreSQL', level: 75, color: 'from-blue-600 to-blue-800' },
    ],
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'DevOps & Cloud',
    icon: <Cloud className="text-cyan-500" size={24} />,
    skills: [
      { name: 'AWS', level: 70, color: 'from-orange-500 to-yellow-500' },
      { name: 'Docker', level: 75, color: 'from-blue-500 to-cyan-500' },
      { name: 'CI/CD', level: 80, color: 'from-green-500 to-teal-500' },
      { name: 'Linux', level: 85, color: 'from-yellow-600 to-yellow-400' },
    ],
    gradient: 'from-cyan-500/20 to-teal-500/20',
  },
  {
    title: 'Mobile Development',
    icon: <Smartphone className="text-green-500" size={24} />,
    skills: [
      { name: 'React Native', level: 78, color: 'from-blue-400 to-cyan-400' },
      { name: 'Flutter', level: 65, color: 'from-blue-500 to-indigo-500' },
      { name: 'PWA', level: 85, color: 'from-purple-500 to-pink-500' },
      { name: 'Responsive Design', level: 92, color: 'from-teal-500 to-emerald-500' },
    ],
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    title: 'Performance & Tools',
    icon: <Zap className="text-yellow-500" size={24} />,
    skills: [
      { name: 'Webpack', level: 75, color: 'from-blue-600 to-blue-800' },
      { name: 'Jest', level: 80, color: 'from-red-500 to-orange-500' },
      { name: 'Web Vitals', level: 85, color: 'from-green-500 to-teal-500' },
      { name: 'Git', level: 90, color: 'from-orange-600 to-red-600' },
    ],
    gradient: 'from-yellow-500/20 to-orange-500/20',
  },
]

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section className="py-20 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50/20 via-white to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            My <span className="gradient-text">Skills</span> & Expertise
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Mastery across the full stack, from pixel-perfect designs to scalable architectures
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skillCategories.map((category, index) => (
            <button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === index
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gradient-to-r from-white/10 to-white/5 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10'
              }`}
            >
              {category.icon}
              <span>{category.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Category Skills */}
        <div className="glass-effect rounded-3xl p-8 backdrop-blur-sm mb-12">
          <div className="flex items-center space-x-3 mb-8">
            {skillCategories[activeCategory].icon}
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {skillCategories[activeCategory].title}
            </h3>
          </div>

          <div className="space-y-6">
            {skillCategories[activeCategory].skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900 dark:text-white">{skill.name}</span>
                  <span className="text-sm font-bold gradient-text">{skill.level}%</span>
                </div>
                <div className="h-3 rounded-full bg-gradient-to-r from-white/20 to-white/5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className={`p-6 rounded-2xl backdrop-blur-sm border border-white/20 dark:border-white/10 ${category.gradient}`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 rounded-full bg-white/10 mb-4">
                  {category.icon}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">{category.title.split(' ')[0]}</h4>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {category.skills.length} skills
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}