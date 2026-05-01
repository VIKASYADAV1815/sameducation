"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-heading font-bold text-3xl tracking-wide text-slate-900 uppercase">
                SamEducation<span className="text-primary-500">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">
              About
            </Link>
            <Link href="/services" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">
              Services
            </Link>
            <Link href="/destinations" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">
              Destinations
            </Link>
            <Link href="/contact" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link 
              href="/" 
              className="block px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 uppercase tracking-wider"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className="block px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 uppercase tracking-wider"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/services" 
              className="block px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 uppercase tracking-wider"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="/destinations" 
              className="block px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 uppercase tracking-wider"
              onClick={() => setIsMenuOpen(false)}
            >
              Destinations
            </Link>
            <Link 
              href="/contact" 
              className="block px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 uppercase tracking-wider"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
