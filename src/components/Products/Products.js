// src/components/Products/Products.js
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiShoppingCart, FiHeart, FiStar, FiX } from 'react-icons/fi'; // Added FiX import

const Products = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { key: 'all', label: 'All Products' },
    { key: 'beauty', label: 'Beauty' },
    { key: 'skincare', label: 'Skincare' },
    { key: 'fashion', label: 'Fashion' },
    { key: 'accessories', label: 'Accessories' }
  ];

  const products = [
    {
      id: 1,
      name: 'Vitamin C Serum',
      category: 'skincare',
      price: '₦4,500',
      originalPrice: '₦6,000',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Brightening serum with 20% Vitamin C for glowing skin',
      rating: 4.8,
      reviews: 124,
      isNew: true,
      isBestSeller: true
    },
    {
      id: 2,
      name: 'Korean Lip Tint Set',
      category: 'beauty',
      price: '₦3,200',
      originalPrice: '₦4,500',
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Long-lasting lip tints in 6 beautiful shades',
      rating: 4.9,
      reviews: 89,
      isNew: true,
      isBestSeller: false
    },
    {
      id: 3,
      name: 'Designer Handbag',
      category: 'fashion',
      price: '₦12,000',
      originalPrice: '₦15,000',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Elegant leather handbag with gold hardware',
      rating: 4.7,
      reviews: 67,
      isNew: false,
      isBestSeller: true
    },
    {
      id: 4,
      name: 'Jade Roller Set',
      category: 'skincare',
      price: '₦2,800',
      originalPrice: '₦3,500',
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Rose quartz and jade facial roller for glowing skin',
      rating: 4.6,
      reviews: 156,
      isNew: false,
      isBestSeller: false
    },
    {
      id: 5,
      name: 'Statement Earrings',
      category: 'accessories',
      price: '₦1,500',
      originalPrice: '₦2,000',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Trendy geometric earrings for any occasion',
      rating: 4.8,
      reviews: 92,
      isNew: true,
      isBestSeller: false
    },
    {
      id: 6,
      name: 'AHA BHA Toner',
      category: 'skincare',
      price: '₦3,800',
      originalPrice: '₦4,800',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      description: 'Chemical exfoliant for smooth, clear skin',
      rating: 4.9,
      reviews: 203,
      isNew: false,
      isBestSeller: true
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleOrder = (product) => {
  const message = `Hi Bisrat! I want to order: ${product.name} - ${product.price}`;
  const telegramUrl = `https://t.me/bisratofficial?text=${encodeURIComponent(message)}`;
  window.open(telegramUrl, '_blank');
};

  return (
    <section id="products" ref={ref} className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-poppins">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handpicked products that I personally love and recommend
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category.key
                  ? 'bg-primary-pink text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        NEW
                      </span>
                    )}
                    {product.isBestSeller && (
                      <span className="bg-accent-gold text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                        BEST SELLER
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-pink-50 transition-colors">
                    <FiHeart className="text-gray-600 hover:text-primary-pink" size={16} />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <FiStar className="text-accent-gold fill-current" size={16} />
                      <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xl font-bold text-primary-pink">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">{product.originalPrice}</span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleOrder(product)}
                      className="flex-1 bg-gradient-to-r from-primary-pink to-primary-coral text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                    >
                      <FiShoppingCart size={18} />
                      Order Now
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedProduct(product)}
                      className="px-4 border-2 border-gray-300 text-gray-600 rounded-xl font-semibold hover:border-primary-pink hover:text-primary-pink transition-colors"
                    >
                      Details
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-primary-pink text-primary-pink px-8 py-4 rounded-full font-semibold hover:bg-primary-pink hover:text-white transition-all duration-300"
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {selectedProduct.name}
                    </h3>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <FiStar className="text-accent-gold fill-current" />
                        <span className="font-semibold">{selectedProduct.rating}</span>
                        <span className="text-gray-500">({selectedProduct.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FiX size={24} />
                  </button>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {selectedProduct.description}
                </p>
                
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-2xl font-bold text-primary-pink">{selectedProduct.price}</span>
                  {selectedProduct.originalPrice && (
                    <span className="text-xl text-gray-400 line-through">{selectedProduct.originalPrice}</span>
                  )}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOrder(selectedProduct)}
                  className="w-full bg-gradient-to-r from-primary-pink to-primary-coral text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 text-lg hover:shadow-lg transition-all"
                >
                  <FiShoppingCart size={20} />
                  Order via WhatsApp
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Products;