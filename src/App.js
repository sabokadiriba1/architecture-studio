// src/App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Products from './components/Products/Products';
import Portfolio from './components/Portfolio/Portfolio';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <Services />
      <Products />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
      
      {/* Telegram Floating Button */}
      <TelegramFloat />
    </div>
  );
}

// Telegram Floating Component
const TelegramFloat = () => (
  <a
    href="https://t.me/DirTeckOfficial"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
  >
    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.139c-.174-.845-1.01-1.5-1.99-1.5-.232 0-.464.032-.696.096l-2.724.9c-.696.232-1.392.348-2.088.348s-1.392-.116-2.088-.348l-2.724-.9c-.232-.064-.464-.096-.696-.096-.98 0-1.816.655-1.99 1.5L2 16.861c.174.845 1.01 1.5 1.99 1.5.232 0 .464-.032.696-.096l2.724-.9c.696-.232 1.392-.348 2.088-.348s1.392.116 2.088.348l2.724.9c.232.064.464.096.696.096.98 0 1.816-.655 1.99-1.5L20 8.139z"/>
    </svg>
  </a>
);

export default App;