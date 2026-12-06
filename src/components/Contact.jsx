import { motion } from 'framer-motion';

export default function Contact() {

  return (
    <section id="contact" className="relative bg-gray-900 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558494949-ef6e8d79659b?w=1600&q=80')] bg-cover bg-center opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900" />
      <div className="relative z-10 section-container">
        <div className="grid md:grid-cols-12 gap-12">
          <motion.div
            md:col-span={4}
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)]">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Get in Touch</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Have questions about our hardware products or need a custom quote for your organization?
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 flex-shrink-0 mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-white">sales@coreforge.com</p>
                  <p className="text-gray-400 text-sm">Enterprise Sales Team</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 flex-shrink-0 mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-white">+1 (555) 123-4567</p>
                  <p className="text-gray-400 text-sm">Mon - Fri: 9AM - 6PM EST</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 flex-shrink-0 mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-white">100 Tech Park Drive, Suite 500</p>
                  <p className="text-gray-400 text-sm">San Jose, CA 95134, USA</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            md:col-span={8}
            className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="input-field bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20"
                    required
                  />
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10" />
                </div>
                <div className="relative group">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="input-field bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20"
                    required
                  />
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10" />
                </div>
              </div>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Company / Organization"
                  className="input-field bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20"
                  required
                />
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10" />
              </div>
              <div className="relative group">
                <textarea
                  rows={4}
                  placeholder="How can we help you?"
                  className="input-field h-32 bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 resize-none"
                  required
                />
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10" />
              </div>
              <button
                type="submit"
                className="w-full btn-primary bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}