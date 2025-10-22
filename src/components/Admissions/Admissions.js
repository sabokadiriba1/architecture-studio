// src/components/Admissions/Admissions.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiDownload, FiCalendar, FiCheckCircle,FiX } from 'react-icons/fi';

const Admissions = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [showForm, setShowForm] = useState(false);

  const requirements = [
    'Completed application form',
    'Birth certificate',
    'Previous school records',
    'Medical examination report',
    '4 recent passport photos',
    'Parent/guardian identification'
  ];

  const processSteps = [
    { step: 1, title: 'Submit Application', description: 'Complete and submit the online application form' },
    { step: 2, title: 'Entrance Assessment', description: 'Schedule and complete the entrance assessment' },
    { step: 3, title: 'Family Interview', description: 'Participate in a family interview session' },
    { step: 4, title: 'Admission Decision', description: 'Receive admission decision within 2 weeks' }
  ];

  return (
    <section id="admissions" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4 font-poppins">
            Admissions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join our community of learners and discover the Ifa Boru difference
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Admission Requirements */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Admission Requirements</h3>
            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <ul className="space-y-4">
                {requirements.map((requirement, index) => (
                  <motion.li
                    key={requirement}
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <FiCheckCircle className="text-accent-green flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Download Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-primary-blue text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-primary-blue-dark transition-colors"
            >
              <FiDownload size={20} />
              Download Application Form
            </motion.button>
          </motion.div>

          {/* Admission Process */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Admission Process</h3>
            <div className="space-y-6">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-4 bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-accent-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">{step.step}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Apply Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(true)}
              className="w-full mt-8 bg-accent-yellow text-gray-900 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-yellow-500 transition-colors"
            >
              <FiCalendar size={20} />
              Apply Online Now
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Application Form Modal */}
      {showForm && (
        <ApplicationForm onClose={() => setShowForm(false)} />
      )}
    </section>
  );
};

// Application Form Component
const ApplicationForm = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold text-gray-800">Online Application</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>
      </div>
      <div className="p-6">
        <p className="text-gray-600 mb-6">
          Please fill out this form and we'll contact you within 24 hours.
        </p>
        {/* Form fields would go here */}
        <div className="space-y-4">
          <input type="text" placeholder="Student's Full Name" className="w-full p-3 border rounded-xl" />
          <input type="email" placeholder="Parent's Email" className="w-full p-3 border rounded-xl" />
          <input type="tel" placeholder="Phone Number" className="w-full p-3 border rounded-xl" />
          <select className="w-full p-3 border rounded-xl">
            <option>Select Grade Level</option>
            <option>Kindergarten</option>
            <option>Primary School</option>
            <option>Secondary School</option>
          </select>
        </div>
        <button className="w-full mt-6 bg-primary-blue text-white py-4 rounded-xl font-semibold hover:bg-primary-blue-dark transition-colors">
          Submit Application
        </button>
      </div>
    </div>
  </div>
);

export default Admissions;