import React from 'react';
import {ArrowRight, Sparkles} from 'lucide-react';
import {ImageWithFallback} from './fallback/ImageWithFallback';
import {motion} from 'motion/react';

export function Hero() {
  return (
    <section className="min-h-screen pt-24 pb-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            className="lg:col-span-7 lg:pt-12"
            initial={{opacity: 0, x: -50}}
            animate={{opacity: 1, x: 0}}
            transition={{duration: 0.8, ease: 'easeOut'}}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              We craft digital
              <span className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                experiences that
              </span>
              <span className="block mt-2">transform ideas</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-xl">
              Innovexa builds AI-powered web applications, automation tools, and
              human-centered products for startups and enterprises ready to lead
              their industry.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 bg-black text-white rounded-full hover:bg-gray-900 transition-all hover:scale-105 flex items-center justify-center gap-2">
                Start Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border-2 border-gray-200 rounded-full hover:border-gray-300 transition-colors">
                View Case Studies
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-16 max-w-lg">
              <div>
                <div className="text-3xl mb-1">50+</div>
                <div className="text-sm text-gray-600">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl mb-1">98%</div>
                <div className="text-sm text-gray-600">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl mb-1">24/7</div>
                <div className="text-sm text-gray-600">Support Available</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 relative"
            initial={{opacity: 0, x: 50}}
            animate={{opacity: 1, x: 0}}
            transition={{duration: 0.8, delay: 0.2, ease: 'easeOut'}}
          >
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1676277757211-ebd7fdeb3d5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjB3b3JraW5nfGVufDF8fHx8MTc2MTgwNTY2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Creative team collaboration"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>

              <div className="absolute -bottom-8 -left-8 z-20 bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-[200px]">
                <div className="text-sm text-gray-500 mb-2">
                  Active Projects
                </div>
                <div className="text-3xl mb-2">23</div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                </div>
              </div>

              <div className="absolute -top-12 -right-12 w-64 h-64 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
