import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Server, ShieldCheck, Truck, Cpu, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/15 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)] pointer-events-none" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-8 xl:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-sm font-medium mb-8 animate-pulse"
            >
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span>Free shipping on orders over $500</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-[1.05] mb-6 text-balance"
            >
              Powering IT &amp; Corporate
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-500">Infrastructure</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 lg:mb-10 max-w-xl leading-relaxed"
            >
              Premium hardware technical products engineered for modern enterprises. From servers and storage to CPUs and networking equipment — deliver performance, reliability, and scale.
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
                <Link to="/products" className="btn-primary w-full sm:w-auto">
                  Explore Products <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </motion.div>
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline w-full sm:w-auto"
              >
                Contact Sales
              </motion.a>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[{ Icon: Server, title: 'Enterprise Grade', detail: 'Built for scale' }, { Icon: ShieldCheck, title: 'Secure & Certified', detail: 'ISO 27001 compliant' }, { Icon: Truck, title: 'Fast Delivery', detail: '2-5 business days' }].map(({ Icon, title, detail }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.1, type: 'spring' }}
                  className="flex items-center gap-3 px-3 py-3 bg-white/80 rounded-xl border border-gray-200/80 shadow-sm"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-gray-900 uppercase tracking-wider">{title}</p>
                    <p className="text-xs text-gray-500">{detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[560px] flex items-center justify-center">
              <div className="animate-float relative z-10 w-full h-full max-w-[560px]">
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-5 sm:p-7 border border-slate-700 shadow-2xl shadow-slate-900/20 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(59,130,246,0.25),transparent_32%),radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.16),transparent_28%)]" />
                  <div className="relative h-full flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                        <span className="text-xs font-semibold text-slate-300 uppercase tracking-[0.18em]">System online</span>
                      </div>
                      <span className="text-xs text-slate-400">Rack 04</span>
                    </div>

                    <div className="relative flex-1 rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4 sm:p-5 overflow-hidden">
                      <div className="absolute right-5 top-5 grid grid-cols-4 gap-2">
                        {Array.from({ length: 12 }).map((_, index) => (
                          <span key={index} className="w-1.5 h-1.5 rounded-full bg-blue-400/70 shadow-[0_0_8px_rgba(96,165,250,0.7)]" />
                        ))}
                      </div>
                      <div className="space-y-3 pr-20">
                        {[98, 84, 91].map((speed, index) => (
                          <div key={speed} className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-3 sm:px-4">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-slate-400">NODE 0{index + 1}</span>
                              <span className="text-xs font-semibold text-emerald-400">{speed}%</span>
                            </div>
                            <div className="mt-2 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                              <motion.div initial={{ width: 0 }} animate={{ width: `${speed}%` }} transition={{ delay: 0.8 + index * 0.15, duration: 0.8 }} className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Cpu className="w-6 h-6 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-white font-bold text-base sm:text-lg">Xeon Platinum 8480+</h3>
                        <p className="text-slate-300 text-xs sm:text-sm">2.0GHz • 56 Cores • 112 Threads</p>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -left-6 w-28 h-28 bg-purple-300/30 rounded-full blur-xl pointer-events-none" />
                <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-emerald-300/20 rounded-full blur-xl pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}