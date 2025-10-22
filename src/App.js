// src/App.js
import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Products from './components/Products/Products';
import Testimonials from './components/Testimonials/Testimonials';
import Delivery from './components/Delivery/Delivery';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-white font-nunito">
      <Header />
      <Hero />
      <About />
      <Products />
      <Testimonials />
      <Delivery />
      <Contact />
      <Footer />
      
      {/* WhatsApp Floating Button */}
      <WhatsAppFloat />
    </div>
  );
}

// WhatsApp Floating Component
const TelegramFloat = () => (
  <a
    href="https://t.me/bisratofficial"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
  >
    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.139c-.174-.845-1.01-1.5-1.99-1.5-.232 0-.464.032-.696.096l-2.724.9c-.696.232-1.392.348-2.088.348s-1.392-.116-2.088-.348l-2.724-.9c-.232-.064-.464-.096-.696-.096-.98 0-1.816.655-1.99 1.5L2 16.861c.174.845 1.01 1.5 1.99 1.5.232 0 .464-.032.696-.096l2.724-.9c.696-.232 1.392-.348 2.088-.348s1.392.116 2.088.348l2.724.9c.232.064.464.096.696.096.98 0 1.816-.655 1.99-1.5L20 8.139z"/>
    </svg>
  </a>
);
const WhatsAppFloat = () => (
  <a
    href="https://wa.me/251912345678?text=Hi%20Bisrat!%20I%20want%20to%20order%20a%20product"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
  >
    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893c0-3.189-1.248-6.189-3.515-8.447"/>
    </svg>
  </a>
);
export default App;