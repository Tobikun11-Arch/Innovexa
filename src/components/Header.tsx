import React from 'react';
import {Menu, X} from 'lucide-react';
import {useState} from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex justify-center items-center">
          <img src="logo.png" alt="" className="w-10 h-10"/>
          <span className="text-xl">Innovexa</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#services"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            Services
          </a>
          <a
            href="#process"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            Process
          </a>
          <a
            href="#work"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            Work
          </a>
          <a
            href="#CTA"
            className="px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            Let's Talk
          </a>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-6 py-4 flex flex-col gap-4">
            <a
              href="#services"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Services
            </a>
            <a
              href="#process"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Process
            </a>
            <a
              href="#work"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Work
            </a>
            <button className="px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors w-full">
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
