import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    product: [
      { name: 'Servers & Storage', href: '/products' },
      { name: 'CPUs & Processors', href: '/products' },
      { name: 'Networking', href: '/products' },
      { name: 'Hardware Chips', href: '/products' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Partners', href: '#' },
    ],
    support: [
      { name: 'Contact Sales', href: '/#contact' },
      { name: 'Documentation', href: '#' },
      { name: 'Support Portal', href: '#' },
      { name: 'Warranty', href: '#' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="section-container pt-20 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10 lg:gap-12 mb-16">
          <div className="sm:col-span-2 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Core<span className="text-blue-400">Forge</span>
              </span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sm leading-relaxed max-w-xs"
            >
              Providing enterprise-grade hardware solutions for IT and corporate infrastructure worldwide.
            </motion.p>
          </div>
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white font-bold text-sm uppercase tracking-wider mb-6"
            >
              Products
            </motion.h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white font-bold text-sm uppercase tracking-wider mb-6"
            >
              Company
            </motion.h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white font-bold text-sm uppercase tracking-wider mb-6"
            >
              Support
            </motion.h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-gray-500"
          >
            &copy; {new Date().getFullYear()} CoreForge Hardware Inc. All rights reserved.
          </motion.p>
          <div className="flex items-center gap-6">
            <motion.a
              href="#"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.301 3.495.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-1.334-.466-1.2-.07-1.678.072-1.842q.03-.063-.008-.104c-.03-.131.121-.393.164-.482-.072-.497-.234-1.02-.42-1.437-.25-.46-.76-.83-1.17-1.145-.41-.31-.947-.41-1.45-.41-.14-.16-.11-.3-.29-.66-.07-.16-.1-.34-.1-.54 0-.296.03-.594.1-.996.37-2.24 1.8-3.96 3.68-4.88-1.18-.26-2.32-.48-3.52-.48-2.95 0-5.34 2.4-5.34 5.37 0 .43.15.843.39 1.184-.47-.201-.96-.46-1.48-.755-.04-.447-.06-.902.02-1.354 0-.354.124-.688.35-.972 1.056-1.584 3.306-2.658 5.62-2.918.485-.235.977-.46 1.47-.676-1.182-.39-2.014-1.35-2.014-2.366 0-.52.21-1.005.57-1.357.37-.361.82-.687 1.32-.955 1.007-.542 2.154-.808 3.31-.816q.318-.001.638.02c.982.067 1.92.348 2.78.834.613.344 1.118.798 1.532 1.324.413.525.65 1.123.65 1.78 0 .21-.014.42-.033.63a11.8 11.8 0 011.106 2.15c-.526.23-1.045.526-1.557.88-.51.356-.872.8-.997 1.31-.126.51-.053 1.05.113 1.52.167.47.442.895.787 1.253.84.877 1.816 1.436 2.875 1.76.318.096.662.144 1.006.144.336 0 .672-.047 1.006-.144 1.058-.324 2.034-.883 2.875-1.76.345-.358.62-.784.787-1.253.166-.47.24-1.01.113-1.52-.125-.51-.487-.954-.997-1.31-.512-.354-1.031-.65-1.557-.88a11.8 11.8 0 011.106-2.15c-.019-.21-.033-.42-.033-.63 0-.657.237-1.255.65-1.78.414-.526.919-.98 1.532-1.324.86-.486 1.798-.767 2.78-.834q.32-.021.638-.02c1.156.008 2.303.274 3.31.816"/></svg>
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.3 3.3c-.8-.8-1.8-1.3-2.9-1.3h-3.3c-1 0-2 .5-2.6 1.2-3.6-2.6-8.2-3.4-12.3-2.2-1 2.8-.8 6.5 1.7 9.5-.6-2-1-4.2-.5-6.5 2.2 3.1 6.5 5.2 11.5 5.2-.3-.1-.5-.1-.8-.2C3.6 17 1 13.5 1 9.6c0-.5.1-.9.2-1.3.4-1.3 1.5-2.1 2.9-2.2-.2-.5-.4-.9-.4-1.5 0-.1 0-.3.1-.4 1.2-1.4 2.9-2.1 4.7-2.2.4-.2.8-.3 1.3-.3H20c1.1 0 2 .9 2 2v4c0 .1-.1.2-.1.3-.3 1.1-.7 2-1.3 2.7-1 1.3-2.4 2.1-4 2.4v-2c0-.3-.1-.7-.4-1-.7-.8-1.8-1.2-2.9-1.2-.3 0-.5.1-.8.2v-.1c-.3-.2-.6-.5-.8-.9-.5-.6-.7-1.4-.4-2.2.1-.2.3-.5.5-.8 1.4-.9 2.8-1.6 4.4-2.1 1.1-.4 2.3-.7 3.5-.7.3 0 .5.1.8.2.3.1.6.4.6.8 0 .6-.4 1.2-1 1.5.3.1.6.2.9.4.4.6.5 1.3.5 2v3.4c0 .6-.4 1-1 1h-3c-.6 0-1-.4-1-1v-2.7c-.7-.1-1.5-.2-2.3-.2h-3.3c-1.1 0-2 .5-2.6 1.2z"/></svg>
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}