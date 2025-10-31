import React from 'react';
import {Github, Twitter, Linkedin, Instagram} from 'lucide-react';

const footerLinks = {
  Services: [
    'AI Solutions',
    'Automation',
    'Product Design',
    'Web Development',
    'Data Analytics'
  ],
  Company: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Contact'],
  Resources: [
    'Case Studies',
    'Documentation',
    'Support',
    'Community',
    'Partners'
  ],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Licenses']
};

const socialLinks = [
  {icon: Github, href: '#', label: 'GitHub'},
  {icon: Twitter, href: '#', label: 'Twitter'},
  {icon: Linkedin, href: '#', label: 'LinkedIn'},
  {icon: Instagram, href: '#', label: 'Instagram'}
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl" />
              <span className="text-2xl">Innovexa</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Building the future of digital innovation, one project at a time.
            </p>

            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-medium mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400">
            © 2025 Innovexa. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
