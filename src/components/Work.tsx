import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {ImageWithFallback} from './fallback/ImageWithFallback';
import {motion} from 'motion/react';

const projects = [
  {
    title: 'AI Analytics Platform',
    category: 'SaaS Product',
    description:
      'Real-time data analytics powered by machine learning for enterprise clients.',
    image:
      'https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxODY5NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['AI/ML', 'Dashboard', 'Analytics']
  },
  {
    title: 'Workflow Automation Suite',
    category: 'Enterprise Tool',
    description:
      'Custom automation platform that reduced manual tasks by 85% for a Fortune 500 company.',
    image:
      'https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2MTc3OTQxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Automation', 'Integration', 'API']
  },
  {
    title: 'FinTech Mobile Experience',
    category: 'Mobile App',
    description:
      'Intuitive financial management app serving 100K+ active users daily.',
    image:
      'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaW5ub3ZhdGlvbnxlbnwxfHx8fDE3NjE4MDIwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Mobile', 'FinTech', 'UX Design']
  },
  {
    title: 'E-Commerce Revolution',
    category: 'Retail Platform',
    description:
      'Next-generation shopping experience with AI-powered recommendations.',
    image:
      'https://images.unsplash.com/photo-1676277757211-ebd7fdeb3d5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjB3b3JraW5nfGVufDF8fHx8MTc2MTgwNTY2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['E-Commerce', 'AI', 'Web App']
  }
];

export function Work() {
  return (
    <section id="work" className="py-24 px-6 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-100px'}}
          transition={{duration: 0.6}}
        >
          <div className="text-sm tracking-wider text-gray-500 mb-4">
            SELECTED WORK
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-4xl md:text-5xl max-w-2xl">
              Projects that pushed
              <span className="block mt-2">boundaries</span>
            </h2>
            <button className="group flex items-center gap-2 text-gray-700 hover:text-black transition-colors self-start lg:self-end">
              View All Projects
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none hidden lg:block">
            <svg
              className="w-full h-full"
              style={{position: 'absolute', top: 0, left: 0}}
            >
              <line
                x1="10%"
                y1="0%"
                x2="90%"
                y2="100%"
                stroke="#e5e7eb"
                strokeWidth="2"
                strokeDasharray="8,8"
              />
            </svg>
          </div>

          <div className="relative space-y-32 lg:space-y-40">
            {projects.map((project, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  className={`relative flex ${
                    isLeft ? 'justify-start' : 'justify-end'
                  }`}
                  initial={{opacity: 0, y: 50, rotate: isLeft ? -3 : 3}}
                  whileInView={{opacity: 1, y: 0, rotate: 0}}
                  viewport={{once: true, margin: '-150px'}}
                  transition={{duration: 0.7, delay: 0.1}}
                >
                  <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <motion.div
                      className="w-4 h-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full shadow-lg"
                      initial={{scale: 0}}
                      whileInView={{scale: 1}}
                      viewport={{once: true}}
                      transition={{duration: 0.4, delay: 0.3}}
                    />
                  </div>

                  <div
                    className={`w-full lg:w-[480px] xl:w-[540px] ${
                      isLeft
                        ? 'lg:mr-auto lg:translate-x-12'
                        : 'lg:ml-auto lg:-translate-x-12'
                    }`}
                  >
                    <motion.div
                      className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
                      whileHover={{y: -8}}
                      transition={{duration: 0.3}}
                    >
                      <div className="relative overflow-hidden bg-gray-200 aspect-[4/3]">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-6">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform">
                            <ArrowUpRight className="w-6 h-6 text-black" />
                          </div>
                        </div>
                      </div>

                      <div className="p-8">
                        <div className="text-sm text-gray-500 mb-2">
                          {project.category}
                        </div>
                        <h3 className="text-2xl mb-3">{project.title}</h3>
                        <p className="text-gray-600 leading-relaxed mb-6">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="px-4 py-2 bg-gray-50 rounded-full text-sm border border-gray-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
