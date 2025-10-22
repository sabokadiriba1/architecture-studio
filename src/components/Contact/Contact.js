// src/components/Contact/Contact.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiPhone, FiMail, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    studentGrade: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '', studentGrade: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: FiMapPin,
      title: 'Visit Us',
      info: 'Bole Road, Addis Ababa, Ethiopia',
      link: 'https://maps.google.com'
    },
    {
      icon: FiPhone,
      title: 'Call Us',
      info: '+251 11 123 4567',
      link: 'tel:+251111234567'
    },
    {
      icon: FiMail,
      title: 'Email Us',
      info: 'info@ifaboruschool.edu.et',
      link: 'mailto:info@ifaboruschool.edu.et'
    }
  ];

  return (
    <section id="contact" ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4 font-poppins">
            Contact Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get in touch with us for any inquiries or to schedule a visit
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Get In Touch</h3>

            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={item.link}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-primary-blue rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">
                      {item.title}
                    </div>
                    <div className="text-gray-600">
                      {item.info}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl p-4 h-64">
              <div className="w-full h-full bg-gray-200 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <FiMapPin size={32} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-500">School Location Map</p>
                  <p className="text-sm text-gray-400 mt-2">Bole Road, Addis Ababa</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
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
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                    placeholder="+251 ___ ______"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    Student Grade
                  </label>
                  <select
                    name="studentGrade"
                    value={formData.studentGrade}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                  >
                    <option value="">Select grade level</option>
                    <option value="kindergarten">Kindergarten</option>
                    <option value="primary">Primary School</option>
                    <option value="secondary">Secondary School</option>
                  </select>
                </div>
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
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your inquiry or interest in our school..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary-blue text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-primary-blue-dark transition-all duration-300 text-lg"
              >
                Send Message
                <FiSend size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;