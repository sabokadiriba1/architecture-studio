// src/components/Contact/Contact.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiPhone, FiMessageCircle, FiMail, FiInstagram } from 'react-icons/fi';

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `New Order Inquiry from ${formData.name} (${formData.phone}): ${formData.message}`;
    const whatsappUrl = `https://wa.me/251912345678?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({ name: '', phone: '', message: '' });
    alert('Thank you! Redirecting to WhatsApp...');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: FiPhone,
      title: 'Call Me',
      info: '+251 91 234 5678',
      link: 'tel:+251912345678',
      color: 'from-green-500 to-green-600'
    },
    {
    icon: FiMessageCircle,
    title: 'Telegram', 
    info: 'Quick Response',
    link: 'https://t.me/bisratofficial', 
    color: 'from-blue-500 to-blue-600' 
   },
    {
      icon: FiMessageCircle,
      title: 'WhatsApp',
      info: 'Quick Response',
      link: 'https://wa.me/251912345678?text=Hi%20Bisrat!%20I%20want%20to%20order%20a%20product',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FiInstagram,
      title: 'Instagram',
      info: '@bisrat.official',
      link: 'https://instagram.com/bisrat.official',
      color: 'from-pink-500 to-purple-600'
    },
    {
      icon: FiMail,
      title: 'Email',
      info: 'hello@bisrat.com',
      link: 'mailto:hello@bisrat.com',
      color: 'from-blue-500 to-blue-600'
    }
  ];

  return (
    <section id="contact" ref={ref} className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-poppins">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions or ready to order? I'm here to help!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-8">
              Quick Contact
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.title}
                  href={method.link}
                  target={method.link.startsWith('http') ? '_blank' : '_self'}
                  rel={method.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className={`bg-gradient-to-r ${method.color} text-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <method.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">
                        {method.title}
                      </div>
                      <div className="text-white/90 text-sm">
                        {method.info}
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Response Time */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="bg-pink-50 rounded-2xl p-6 border border-pink-200"
            >
              <h4 className="font-semibold text-gray-800 mb-2">Quick Response Guarantee</h4>
              <p className="text-gray-600 text-sm">
                I typically respond to all messages within 1-2 hours during business hours (9 AM - 9 PM).
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-pink focus:border-transparent transition-all"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-pink focus:border-transparent transition-all"
                  placeholder="+251 ___ ______"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-pink focus:border-transparent transition-all resize-none"
                  placeholder="Tell me what product you're interested in or any questions you have..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-primary-pink to-primary-coral text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 text-lg"
              >
                <FiMessageCircle size={20} />
                Send via WhatsApp
              </motion.button>
            </form>

            {/* Privacy Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-6 text-center"
            >
              <p className="text-sm text-gray-500">
                Your information is safe with us. We never share your details with third parties.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;