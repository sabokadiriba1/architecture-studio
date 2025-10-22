// src/components/Delivery/Delivery.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiTruck, FiClock, FiMapPin, FiShield } from 'react-icons/fi';

const Delivery = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const features = [
    {
      icon: FiTruck,
      title: 'Fast Delivery',
      description: 'Quick shipping across all major cities in Ethiopia'
    },
    {
      icon: FiClock,
      title: '24-48 Hours',
      description: 'Most orders delivered within 1-2 business days'
    },
    {
      icon: FiMapPin,
      title: 'Nationwide',
      description: 'We deliver to every corner of the country'
    },
    {
      icon: FiShield,
      title: 'Secure Packaging',
      description: 'Products arrive safely with premium packaging'
    }
  ];

  const cities = [
    'Addis Ababa', 'Dire Dawa', 'Hawassa', 'Bahir Dar', 
    'Mekelle', 'Gondar', 'Adama', 'Jimma', 'Harar'
  ];

  return (
    <section ref={ref} className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-poppins">
            Fast & Reliable Delivery
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We deliver to all cities across Ethiopia with care and speed
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-pink to-primary-coral rounded-2xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Delivery Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            We Deliver To These Cities & More!
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {cities.map((city, index) => (
              <motion.span
                key={city}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-pink-50 text-primary-pink px-4 py-2 rounded-full font-medium hover:bg-primary-pink hover:text-white transition-all cursor-pointer"
              >
                {city}
              </motion.span>
            ))}
          </div>
          
          {/* Delivery Time Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-8 p-4 bg-green-50 rounded-xl border border-green-200"
          >
            <p className="text-green-800 font-semibold">
              🚚 Same-day delivery available in Addis Ababa for orders before 2 PM!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Delivery;