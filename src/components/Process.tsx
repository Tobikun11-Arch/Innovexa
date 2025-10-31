import React from 'react';
import {Lightbulb, Pencil, Rocket, TrendingUp} from 'lucide-react';
import {motion} from 'motion/react';

const steps = [
  {
    number: '01',
    icon: Lightbulb,
    title: 'Discover',
    description:
      'We dive deep into your vision, challenges, and goals to understand what success looks like for you.'
  },
  {
    number: '02',
    icon: Pencil,
    title: 'Design',
    description:
      'Our designers craft beautiful, intuitive experiences that users love and stakeholders approve.'
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Develop',
    description:
      'We build scalable, performant solutions using the latest technologies and best practices.'
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Deliver',
    description:
      'Launch with confidence and continue optimizing based on real user data and feedback.'
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{opacity: 0, x: -50}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, margin: '-100px'}}
            transition={{duration: 0.7}}
          >
            <div className="text-sm tracking-wider text-gray-500 mb-4">
              OUR APPROACH
            </div>
            <h2 className="text-4xl md:text-5xl mb-6">
              A process built
              <span className="block mt-2">for innovation</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              We don't believe in one-size-fits-all. Every project gets a
              tailored approach that adapts to your unique needs and timeline.
            </p>

            <div className="space-y-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex gap-6 group"
                    initial={{opacity: 0, x: -30}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true, margin: '-50px'}}
                    transition={{duration: 0.5, delay: index * 0.15}}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300">
                        <Icon className="w-8 h-8 text-gray-700 group-hover:text-white transition-colors" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="text-sm text-gray-400">
                          {step.number}
                        </span>
                        <h3 className="text-xl">{step.title}</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="relative hidden lg:block"
            initial={{opacity: 0, x: 50}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, margin: '-100px'}}
            transition={{duration: 0.7}}
          >
            <div className="relative h-[600px]">
              <div className="absolute top-0 right-0 w-80 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl mb-4" />
                <div className="text-sm text-gray-500 mb-2">Strategy</div>
                <h3 className="text-lg mb-3">Research & Planning</h3>
                <p className="text-sm text-gray-600">
                  Deep market analysis and user research to inform every
                  decision we make.
                </p>
              </div>

              <div className="absolute top-32 right-12 w-80 bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-3xl p-8 shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-300 z-10">
                <div className="w-12 h-12 bg-white/10 rounded-xl mb-4" />
                <div className="text-sm text-white/60 mb-2">Execution</div>
                <h3 className="text-lg mb-3">Build & Test</h3>
                <p className="text-sm text-white/80">
                  Rapid prototyping and iterative development to ensure quality
                  at every stage.
                </p>
              </div>

              <div className="absolute bottom-0 right-4 w-80 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl mb-4" />
                <div className="text-sm text-gray-500 mb-2">Growth</div>
                <h3 className="text-lg mb-3">Optimize & Scale</h3>
                <p className="text-sm text-gray-600">
                  Continuous improvement based on analytics and user behavior
                  patterns.
                </p>
              </div>

              <div className="absolute top-1/2 left-0 w-72 h-72 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
