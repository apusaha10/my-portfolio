"use client";

import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Product Manager at TechCorp",
    content:
      "Working with Apu was an absolute pleasure. She delivered exceptional work on time and exceeded our expectations with her attention to detail.",
    rating: 5,
    imageColor: "from-purple-500 to-pink-500",
  },
  {
    name: "Sarah Miller",
    role: "CEO at StartupXYZ",
    content:
      "The website Apu built for us increased our conversion rate by 40%. Her technical expertise and creative approach are unmatched.",
    rating: 5,
    imageColor: "from-blue-500 to-cyan-500",
  },
  {
    name: "Michael Chen",
    role: "CTO at InnovateLabs",
    content:
      "Apu transformed our outdated platform into a modern, performant application. Her code is clean, scalable, and well-documented.",
    rating: 5,
    imageColor: "from-orange-500 to-yellow-500",
  },
  {
    name: "Emma Davis",
    role: "Design Lead at CreativeCo",
    content:
      "Her eye for design combined with technical skills makes her a rare talent. She understands both aesthetics and functionality perfectly.",
    rating: 5,
    imageColor: "from-green-500 to-emerald-500",
  },
  {
    name: "David Wilson",
    role: "Director at EnterpriseTech",
    content:
      "We've worked with many developers, but Apu stands out. She's proactive, communicative, and delivers high-quality work consistently.",
    rating: 5,
    imageColor: "from-rose-500 to-pink-500",
  },
  {
    name: "Lisa Anderson",
    role: "Founder at GrowthHack",
    content:
      "The mobile app she developed has been crucial to our success. Her expertise in React Native and performance optimization is impressive.",
    rating: 5,
    imageColor: "from-indigo-500 to-purple-500",
  },
];

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section className="py-20 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50/30 via-blue-50/20 to-purple-50/30 dark:from-gray-900 dark:via-purple-900/10 dark:to-gray-900"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 border border-purple-200/50 dark:border-purple-800/50 mb-6">
            <Quote className="text-purple-500" size={16} />
            <span className="text-sm font-medium gradient-text">
              What People Say
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Don&apos;t just take my word for it - hear from clients and
            colleagues I&apos;ve worked with
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="mb-12">
          <div className="glass-effect rounded-3xl p-8 md:p-12 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Client Image */}
              <div
                className={`w-24 h-24 rounded-full bg-gradient-to-br ${testimonials[activeTestimonial].imageColor} flex-shrink-0`}
              >
                <div className="w-full h-full rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {testimonials[activeTestimonial].name.charAt(0)}
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="fill-yellow-500 text-yellow-500"
                      size={20}
                    />
                  ))}
                </div>

                <Quote
                  className="text-purple-500/30 dark:text-purple-500/20 mb-6"
                  size={32}
                />

                <p className="text-xl italic text-gray-700 dark:text-gray-300 mb-8">
                  &ldquo;{testimonials[activeTestimonial].content}&rdquo;
                </p>

                <div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              onClick={() => setActiveTestimonial(index)}
              className={`text-left p-6 rounded-2xl backdrop-blur-sm transition-all ${
                activeTestimonial === index
                  ? "glass-effect border-2 border-purple-500/50"
                  : "bg-gradient-to-br from-white/5 to-white/2 hover:bg-gradient-to-br hover:from-purple-500/10 hover:to-pink-500/10"
              }`}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.imageColor}`}
                >
                  <div className="w-full h-full rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="fill-yellow-500 text-yellow-500"
                    size={14}
                  />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">
                &ldquo;{testimonial.content}&rdquo;
              </p>
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                value: "100%",
                label: "Client Satisfaction",
                color: "from-green-500 to-emerald-500",
              },
              {
                value: "50+",
                label: "Projects Completed",
                color: "from-purple-500 to-pink-500",
              },
              {
                value: "∞",
                label: "Coffee Cups",
                color: "from-orange-500 to-yellow-500",
              },
              {
                value: "24/7",
                label: "Support Available",
                color: "from-blue-500 to-cyan-500",
              },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-br from-white/10 to-white/5"
              >
                <div
                  className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
                >
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
