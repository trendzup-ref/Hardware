import { motion } from 'framer-motion';
import { Server, Cpu, Layers, HardDrive, Settings, Wifi } from 'lucide-react';

const products = [
  {
    name: 'Enterprise Server Rack',
    category: 'Servers',
    price: '$4,999',
    desc: '42U rack-mountable server with redundant power supplies and hot-swap bays.',
    icon: Server,
    features: ['Dual Xeon Processors', '256GB ECC RAM', '4x 1.92TB NVMe', 'Redundant PSU'],
  },
  {
    name: 'Xeon Platinum Processor',
    category: 'CPUs',
    price: '$2,899',
    desc: '56-core processor designed for virtualization, AI workloads, and database servers.',
    icon: Cpu,
    features: ['56 Cores / 112 Threads', '2.0 GHz Base', '105MB Cache', 'DDR5 Support'],
  },
  {
    name: 'Core Switch 48-Port',
    category: 'Networking',
    price: '$3,299',
    desc: 'Layer 3 managed switch with PoE+ and SFP+ uplinks for enterprise networks.',
    icon: Layers,
    features: ['48x 1G PoE+ Ports', '4x 10G SFP+', 'Layer 3 Routing', 'SDN Ready'],
  },
  {
    name: 'NVMe Storage Array',
    category: 'Storage',
    price: '$5,499',
    desc: 'All-flash storage array with 100TB usable capacity and hardware RAID.',
    icon: HardDrive,
    features: ['100TB Usable', 'Dual Controllers', '10GbE iSCSI', 'Snapshot & Clone'],
  },
  {
    name: 'AI Accelerator Card',
    category: 'Hardware Chips',
    price: '$8,999',
    desc: 'Dedicated AI inference accelerator for machine learning workloads.',
    icon: Settings,
    features: ['128GB HBM3', '500 TOPS INT8', 'PCIe 5.0 x16', 'Liquid Cooling'],
  },
  {
    name: 'Wireless Access Point',
    category: 'Networking',
    price: '$899',
    desc: 'Wi-Fi 6E access point for high-density corporate office environments.',
    icon: Wifi,
    features: ['Wi-Fi 6E', '4x4 MU-MIMO', '2.5Gbps Uplink', 'Cloud Managed'],
  },
];

export default function Products() {
  return (
    <section className="bg-white">
      <div className="section-container">
        <div className="section-header">
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            Featured Products
          </motion.h2>
          <motion.p className="section-subtitle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Enterprise-grade hardware for IT infrastructure and corporate data centers
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={product.name}
              whileHover={{ y: -10, scale: 1.02 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.08 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-blue-200 group cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:from-blue-50 group-hover:to-indigo-50 transition-colors duration-300">
                <product.icon className="w-16 h-16 text-gray-400 group-hover:text-blue-600 transition-colors duration-300" />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  New
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">{product.category}</span>
                <span className="text-lg font-bold text-gray-900">{product.price}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-6">{product.desc}</p>
              <ul className="space-y-2 mb-6">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full btn-outline hover:bg-blue-600 hover:text-white">
                Add to Quote
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}