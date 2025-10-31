import React from 'react';
import {ArrowRight, Calendar, MessageSquare, Mail} from 'lucide-react';
import {motion} from 'motion/react';

export function CTA() {
  return (
    <section id="CTA" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="relative"
          initial={{opacity: 0, y: 50}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-100px'}}
          transition={{duration: 0.7}}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-[3rem] transform -rotate-1" />

          <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-[3rem] p-12 lg:p-16 transform rotate-0 hover:rotate-0 transition-transform">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
                  Ready to build
                  <span className="block mt-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    something amazing?
                  </span>
                </h2>
                <p className="text-lg text-gray-300 mb-8 max-w-xl">
                  Let's discuss your project and explore how we can help you
                  achieve your goals with cutting-edge technology.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="group px-8 py-4 bg-white text-black rounded-full hover:bg-gray-100 transition-all hover:scale-105 flex items-center justify-center gap-2">
                    Schedule a Call
                    <Calendar className="w-4 h-4" />
                  </button>
                  <button className="px-8 py-4 border-2 border-white/20 text-white rounded-full hover:border-white/40 transition-colors flex items-center justify-center gap-2">
                    Send a Message
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Email us</div>
                      <div className="text-white">hello@innovexa.com</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">
                        Book a meeting
                      </div>
                      <div className="text-white">
                        Choose your preferred time
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-sm text-gray-300 mb-3">
                    Quick response time
                  </div>
                  <div className="text-2xl text-white mb-2">&lt; 24 hours</div>
                  <div className="text-sm text-gray-400">
                    We typically respond within a few hours
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
