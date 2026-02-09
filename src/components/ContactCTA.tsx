'use client'

import { ArrowRight, MessageSquare, Calendar, Rocket } from 'lucide-react'
import Link from 'next/link'

export default function ContactCTA() {
  return (
    <section className="py-20 relative">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="glass-effect rounded-3xl p-8 md:p-12 backdrop-blur-sm">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 border border-purple-200/50 dark:border-purple-800/50 mb-6">
                <Rocket className="text-purple-500" size={16} />
                <span className="text-sm font-medium gradient-text">
                  Let&apos;s Work Together
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Ready to <span className="gradient-text">Start</span> Your Project?
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
                Whether you have a project in mind or just want to chat about possibilities, I&apos;d love to hear from you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: 'Schedule a Call',
                  description: 'Book a free consultation to discuss your project requirements',
                  icon: <Calendar className="text-purple-500" size={24} />,
                  gradient: 'from-purple-500/10 to-pink-500/10',
                  buttonText: 'Book Now',
                  href: '/contact',
                },
                {
                  title: 'Quick Chat',
                  description: 'Send me a message and I\'ll get back to you within 24 hours',
                  icon: <MessageSquare className="text-blue-500" size={24} />,
                  gradient: 'from-blue-500/10 to-cyan-500/10',
                  buttonText: 'Send Message',
                  href: '/contact',
                },
                {
                  title: 'Project Inquiry',
                  description: 'Have a specific project in mind? Let\'s discuss the details',
                  icon: <Rocket className="text-green-500" size={24} />,
                  gradient: 'from-green-500/10 to-emerald-500/10',
                  buttonText: 'Get Quote',
                  href: '/contact',
                },
              ].map((option, index) => (
                <div
                  key={option.title}
                  className="p-6 rounded-2xl backdrop-blur-sm border border-white/20 dark:border-white/10"
                >
                  <div className={`w-12 h-12 rounded-full ${option.gradient} flex items-center justify-center mb-4`}>
                    {option.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {option.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {option.description}
                  </p>
                  
                  <Link
                    href={option.href}
                    className="inline-flex items-center text-purple-600 dark:text-purple-400 font-medium hover:text-purple-700 dark:hover:text-purple-300"
                  >
                    {option.buttonText}
                    <ArrowRight className="ml-2" size={16} />
                  </Link>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/contact"
                className="group relative px-8 py-4 rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 group-hover:from-purple-700 group-hover:via-pink-700 group-hover:to-blue-700 transition-all"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity"></div>
                <div className="relative flex items-center justify-center text-white font-bold text-lg">
                  Start Your Project
                  <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>

              <Link
                href="/projects"
                className="group px-8 py-4 rounded-2xl border-2 border-purple-300 dark:border-purple-700 text-purple-600 dark:text-purple-400 font-bold text-lg hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 transition-all"
              >
                View My Work
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="text-center md:text-left mb-6 md:mb-0">
                  <div className="text-2xl font-bold gradient-text mb-2">Why Work With Me?</div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Fast delivery • Clear communication • Quality guaranteed
                  </p>
                </div>
                
                <div className="flex items-center space-x-6">
                  {[
                    { value: '24h', label: 'Response Time' },
                    { value: '100%', label: 'Satisfaction' },
                    { value: '∞', label: 'Support' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}