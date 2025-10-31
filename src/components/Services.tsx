import React from 'react';
import {Brain, Zap, Palette, Code, BarChart, Shield} from 'lucide-react';
import {motion} from 'motion/react';

const services = [
  {
    icon: Brain,
    title: 'AI-Powered Solutions',
    description:
      'Intelligent web applications that learn and adapt to your business needs.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    title: 'Automation Tools',
    description:
      'Streamline workflows and boost productivity with custom automation.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Palette,
    title: 'Product Design',
    description:
      'Human-centered design that creates intuitive, delightful experiences.',
    color: 'from-pink-500 to-purple-500'
  },
  {
    icon: Code,
    title: 'Web Development',
    description:
      'Scalable, performant applications built with cutting-edge technology.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: BarChart,
    title: 'Data Analytics',
    description:
      'Turn data into actionable insights with powerful analytics tools.',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      'Bank-level security protocols to protect your most valuable assets.',
    color: 'from-red-500 to-pink-500'
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid lg:grid-cols-12 gap-8 mb-16"
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-100px'}}
          transition={{duration: 0.6}}
        >
          <div className="lg:col-span-5">
            <div className="text-sm tracking-wider text-gray-500 mb-4">
              WHAT WE DO
            </div>
            <h2 className="text-4xl md:text-5xl">
              Services that drive
              <span className="block mt-2">real results</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-lg text-gray-600">
              We combine strategy, design, and technology to build solutions
              that aren't just functional—they're transformative.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isOffset = index % 3 === 1;

            return (
              <motion.div
                key={index}
                className={`group bg-white rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                  isOffset ? '' : ''
                }`}
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-100px'}}
                transition={{duration: 0.5, delay: index * 0.1}}
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
