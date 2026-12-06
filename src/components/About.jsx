import { motion } from 'framer-motion';
import { Building } from 'lucide-react';

export default function About() {
  return (
    <section className="bg-gray-50">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600/10 rounded-3xl blur-3xl" />
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="relative z-10 bg-white rounded-3xl p-8 shadow-2xl border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                  <Building className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Founded 2020</h3>
                  <p className="text-sm text-gray-500">Years of Experience</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <span className="text-xs font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">10K+ Products Delivered</h4>
                    <p className="text-sm text-gray-500">Hardware shipped to corporate clients</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <span className="text-xs font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">500+ Corporate Clients</h4>
                    <p className="text-sm text-gray-500">Trusted by IT companies worldwide</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <span className="text-xs font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">24/7 Support</h4>
                    <p className="text-sm text-gray-500">Round-the-clock technical assistance</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          <div>
            <motion.h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              Building the Future of<span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> IT Infrastructure</span>
            </motion.h2>
            <motion.p className="text-lg text-gray-600 mb-8 leading-relaxed" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              CoreForge Hardware was founded with a simple mission: to provide IT and corporate companies with premium, reliable, and high-performance hardware technical products.
            </motion.p>
            <motion.p className="text-lg text-gray-600 mb-10 leading-relaxed" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              We understand that your infrastructure is the backbone of your business. That's why we source only the best components from leading manufacturers and back every product with enterprise-grade support.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/30 animate-float">
                <span className="text-lg">🚀</span>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Ready to upgrade your infrastructure?</h4>
                <p className="text-sm text-gray-500">Contact our sales team for a custom quote</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}