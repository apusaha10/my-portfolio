'use client'

import { Award, Briefcase, Users, Code } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate developer crafting digital experiences that make a difference
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-6">My Journey</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  Hello! I&apos;m a passionate Full Stack Developer with over 3 years of experience
                  building web applications. My journey began with a curiosity about how websites
                  work, which quickly turned into a full-blown passion for development.
                </p>
                <p>
                  I specialize in modern web technologies like React, Next.js, and Node.js,
                  but I&apos;m always eager to learn and adapt to new tools and frameworks.
                  My approach combines technical expertise with a keen eye for design and
                  user experience.
                </p>
                <p>
                  When I&apos;m not coding, you can find me contributing to open-source projects,
                  writing technical articles, or exploring new technologies in the ever-evolving
                  web development landscape.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Philosophy</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-lg p-2 mr-4">
                    <Code size={20} />
                  </div>
                  <span>Write clean, maintainable code that scales</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-lg p-2 mr-4">
                    <Users size={20} />
                  </div>
                  <span>Focus on user-centric design and accessibility</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-lg p-2 mr-4">
                    <Briefcase size={20} />
                  </div>
                  <span>Deliver solutions that drive business value</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-lg p-2 mr-4">
                    <Award size={20} />
                  </div>
                  <span>Continuous learning and improvement</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500" />

              {/* Timeline items */}
              {[
                {
                  year: '2023 - Present',
                  title: 'Senior Full Stack Developer',
                  company: 'TechCorp Inc.',
                  description: 'Leading development of enterprise web applications using Next.js and microservices architecture.',
                  side: 'left',
                },
                {
                  year: '2021 - 2023',
                  title: 'Full Stack Developer',
                  company: 'StartUpXYZ',
                  description: 'Built and maintained multiple SaaS products from scratch with React and Node.js.',
                  side: 'right',
                },
                {
                  year: '2020 - 2021',
                  title: 'Frontend Developer',
                  company: 'WebDev Agency',
                  description: 'Developed responsive websites and web applications for various clients across industries.',
                  side: 'left',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-12 ${
                    item.side === 'left' ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2'
                  }`}
                >
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-gray-800 border-4 border-primary z-10" />
                  <div
                    className={`ml-12 md:ml-0 ${
                      item.side === 'left' ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                      <div className="text-sm text-primary font-semibold mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <div className="text-gray-600 dark:text-gray-400 mb-3">{item.company}</div>
                      <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}