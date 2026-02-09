"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Briefcase,
  MessageSquare,
  BookOpen,
  Menu,
  X,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Sparkles,
} from "lucide-react";

const navItems = [
  { name: "Home", path: "/", icon: <Home size={20} /> },
  { name: "About", path: "/about", icon: <User size={20} /> },
  { name: "Projects", path: "/projects", icon: <Briefcase size={20} /> },
  { name: "Blog", path: "/blog", icon: <BookOpen size={20} /> },
  { name: "Contact", path: "/contact", icon: <MessageSquare size={20} /> },
];

const socialLinks = [
  {
    icon: <Github size={20} />,
    href: "https://github.com",
    color: "hover:text-gray-900 dark:hover:text-white",
  },
  {
    icon: <Linkedin size={20} />,
    href: "https://linkedin.com",
    color: "hover:text-blue-600",
  },
  {
    icon: <Twitter size={20} />,
    href: "https://twitter.com",
    color: "hover:text-sky-500",
  },
  {
    icon: <Instagram size={20} />,
    href: "https://instagram.com",
    color: "hover:text-pink-600",
  },
];

export default function ColorfulNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Sparkles className="text-purple-500 w-5 h-5 sm:w-6 sm:h-6" />
            <span className="font-bold text-lg sm:text-xl gradient-text">
              Portfolio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full text-sm sm:text-base transition-all duration-300 ${
                  pathname === item.path
                    ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-600 dark:text-purple-400"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Desktop Social Links */}
          <div className="hidden md:flex items-center space-x-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-full bg-gray-100 dark:bg-gray-800 ${social.color} transition-all`}
              >
                {social.icon}
              </a>
            ))}
            <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-semibold hover:from-purple-700 hover:to-pink-700 transition-all">
              Hire Me
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all w-full ${
                  pathname === item.path
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    : "bg-gray-100 dark:bg-gray-800"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
            <div className="flex justify-center space-x-4 pt-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`p-2 rounded-full bg-gray-100 dark:bg-gray-800 ${social.color}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
