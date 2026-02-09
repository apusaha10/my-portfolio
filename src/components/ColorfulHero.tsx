"use client";

import { ArrowRight, Sparkles, Code, Palette, Rocket } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ColorfulHero() {
  return (
    <section className="min-h-screen relative overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern"></div>

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse-glow"></div>
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Column - Text Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 border border-purple-200/50 dark:border-purple-800/50 mb-8">
                <Sparkles className="text-purple-500" size={16} />
                <span className="text-sm font-medium gradient-text">
                  Crafting Digital Experiences
                </span>
              </div>

              {/* Main heading */}
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
                <span className="block">Hello, I&apos;m</span>
                <span className="gradient-text block mt-2">Apu</span>
              </h1>

              {/* Animated title */}
              <div className="inline-block mb-8">
                <div className="flex flex-wrap gap-3">
                  {[
                    "Full Stack Developer",
                    "UI/UX Designer",
                    "Creative Thinker",
                    "Problem Solver",
                  ].map((title) => (
                    <span
                      key={title}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-200/30 dark:border-purple-800/30 text-purple-700 dark:text-purple-300 font-medium"
                    >
                      {title}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed">
                I create{" "}
                <span className="font-bold text-purple-600 dark:text-purple-400">
                  beautiful
                </span>
                ,{" "}
                <span className="font-bold text-pink-600 dark:text-pink-400">
                  functional
                </span>
                , and{" "}
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  performant
                </span>{" "}
                digital experiences that users love.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 mb-8">
                <Link
                  href="/projects"
                  className="group relative px-8 py-4 rounded-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 group-hover:from-purple-700 group-hover:via-pink-700 group-hover:to-blue-700 transition-all"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity"></div>
                  <div className="relative flex items-center justify-center text-white font-bold text-lg">
                    View My Work
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </Link>

                <Link
                  href="/contact"
                  className="group px-8 py-4 rounded-2xl border-2 border-purple-300 dark:border-purple-700 text-purple-600 dark:text-purple-400 font-bold text-lg hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 transition-all"
                >
                  Let&apos;s Connect
                </Link>
              </div>
            </div>

            {/* Right Column - Photo */}
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative group">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition duration-1000"></div>

                {/* Photo container */}
                <div className="relative">
                  {/* Circular photo frame */}
                  <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                    {/* Outer decorative rings */}
                    <div className="absolute -inset-4 border-2 border-purple-300/30 rounded-full animate-spin-slow"></div>
                    <div className="absolute -inset-6 border-2 border-pink-300/20 rounded-full animate-spin-slow-reverse"></div>

                    {/* Photo with circular mask */}
                    <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                      {/* Photo placeholder - Remove this when adding your photo */}
                      <div className="relative w-full h-full">
                        <Image
                          src="/images/apu.JPG" // Change this to your actual photo path
                          alt="Apu"
                          fill
                          sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                          className="object-cover object-center"
                          priority
                        />
                      </div>
                    </div>
                  </div>

                  {/* Floating badges around photo */}
                  <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4">
                    <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-lg animate-bounce">
                      <Code size={20} />
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -left-2 md:-bottom-4 md:-left-4">
                    <div
                      className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold shadow-lg animate-bounce"
                      style={{ animationDelay: "0.5s" }}
                    >
                      <Palette size={20} />
                    </div>
                  </div>
                  <div className="absolute -top-2 -left-2 md:-top-4 md:-left-4">
                    <div
                      className="p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold shadow-lg animate-bounce"
                      style={{ animationDelay: "1s" }}
                    >
                      <Rocket size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              {
                value: "50+",
                label: "Projects",
                icon: <Code className="text-purple-500" />,
                color: "from-purple-500/20 to-pink-500/20",
              },
              {
                value: "3+",
                label: "Years Exp",
                icon: <Rocket className="text-pink-500" />,
                color: "from-pink-500/20 to-blue-500/20",
              },
              {
                value: "100%",
                label: "Satisfaction",
                icon: <Sparkles className="text-blue-500" />,
                color: "from-blue-500/20 to-cyan-500/20",
              },
              {
                value: "∞",
                label: "Creativity",
                icon: <Palette className="text-cyan-500" />,
                color: "from-cyan-500/20 to-purple-500/20",
              },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="glass-effect p-6 rounded-2xl text-center backdrop-blur-sm"
              >
                <div className="flex justify-center mb-3">
                  <div
                    className={`p-3 rounded-full bg-gradient-to-br ${stat.color}`}
                  >
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-purple-300 dark:border-purple-700 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
