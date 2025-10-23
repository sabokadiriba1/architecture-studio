// src/components/Services/Services.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiLayout, FiShoppingCart, FiUsers, FiStar } from 'react-icons/fi';

const Services = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const services = [
    {
      icon: FiLayout,
      title: 'Custom Web Development',
      description: 'Tailored websites built with modern technologies to meet your specific business needs.',
      features: ['React/Next.js', 'Responsive Design', 'SEO Optimized', 'Fast Loading']
    },
    {
      icon: FiShoppingCart,
      title: 'E-Commerce Solutions',
      description: 'Complete online stores with secure payment integration and inventory management.',
      features: ['Payment Gateway', 'Product Management', 'Order System', 'Security']
    },
    {
      icon: FiUsers,
      title: 'Business Websites',
      description: 'Professional corporate websites that establish credibility and drive customer engagement.',
      features: ['Company Profiles', 'Service Pages', 'Contact Forms', 'Blog Integration']
    },
    {
      icon: FiStar,
      title: 'Brand & Portfolio Sites',
      description: 'Stunning websites for personal brands, artists, and professionals to showcase their work.',
      features: ['Portfolio Gallery', 'Social Integration', 'Contact Forms', 'Mobile First']
    }
  ];

  return (
    <section id="services" ref={ref} className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4 font-poppins">
            Our Core Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive web solutions tailored to your unique requirements
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group border border-gray-100 dark:border-gray-700"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-blue to-accent-cyan rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={28} className="text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                    <div className="w-2 h-2 bg-accent-cyan rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-blue to-primary-blue-dark rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
              Let's discuss your requirements and create a website that exceeds your expectations.
            </p>
            <motion.a
              href="https://t.me/DirTeckOfficial"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent-cyan text-primary-blue px-8 py-4 rounded-full font-semibold hover:bg-accent-cyan-light transition-colors inline-block"
            >
              Talk to us on Telegram
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;