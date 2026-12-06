import { motion } from 'framer-motion';
import { Shield, Cpu, Server, Truck, Globe, DollarSign } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Enterprise Security',
    desc: 'All our hardware products are ISO 27001 certified with built-in security features for corporate environments.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Cpu,
    title: 'High Performance',
    desc: 'Latest generation processors and server hardware designed for demanding IT workloads and data centers.',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    icon: Server,
    title: 'Reliable Infrastructure',
    desc: '99.9% uptime guarantee on all server and storage hardware with redundant power and cooling systems.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Nationwide delivery within 2-5 business days with white-glove installation services for corporate clients.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Globe,
    title: 'Global Support',
    desc: '24/7 technical support with dedicated account managers for enterprise hardware deployment.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: DollarSign,
    title: 'Volume Discounts',
    desc: 'Special pricing for bulk orders and long-term corporate partnerships with flexible payment terms.',
    color: 'from-rose-500 to-rose-600',
  },
];

export default function Features() {
  return (
    <section className="bg-gray-50">
      <div className="section-container">
        <div className="section-header">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Why Choose CoreForge
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Premium hardware solutions backed by enterprise-grade support and reliability
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              whileHover={{ y: -8, scale: 1.02 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.05 }}
              className="card-base group"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}