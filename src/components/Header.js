import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-2xl py-2' 
        : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => scrollToSection('home')}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 ${
              isScrolled 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg' 
                : 'bg-white/20 backdrop-blur-sm border border-white/30'
            }`}>
              <span className={`font-bold text-lg ${
                isScrolled ? 'text-white' : 'text-white'
              }`}>AA</span>
            </div>
            <div>
              <h1 className={`text-xl font-black transition-all duration-500 ${
                isScrolled ? 'text-gray-800' : 'text-white'
              } group-hover:scale-105`}>
                AA Transport
              </h1>
              <p className={`text-xs transition-all duration-500 ${
                isScrolled ? 'text-gray-600' : 'text-white/80'
              }`}>
                Reliable Rides to Iqra University
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {[
              { name: 'Home', id: 'home', icon: '🏠' },
              { name: 'About', id: 'about', icon: '👨‍💼' },
              { name: 'Services', id: 'services', icon: '🚗' },
              { name: 'Routes', id: 'routes', icon: '🛣️' },
              { name: 'Gallery', id: 'gallery', icon: '📸' },
              { name: 'Contact', id: 'contact', icon: '📞' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    : 'text-white hover:text-yellow-300 hover:bg-white/10'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}
            
            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('contact')}
              className="ml-4 px-8 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 rounded-2xl font-bold hover:from-yellow-300 hover:to-orange-400 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
            >
              <span>🚗</span>
              <span>Book Now</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`lg:hidden p-3 rounded-2xl transition-all duration-300 ${
              isScrolled 
                ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' 
                : 'bg-white/20 hover:bg-white/30 text-white'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <div className={`py-4 rounded-3xl backdrop-blur-lg border ${
            isScrolled 
              ? 'bg-white/95 border-gray-200' 
              : 'bg-white/10 border-white/20'
          }`}>
            <div className="flex flex-col space-y-2 px-4">
              {[
                { name: 'Home', id: 'home', icon: '🏠' },
                { name: 'About', id: 'about', icon: '👨‍💼' },
                { name: 'Services', id: 'services', icon: '🚗' },
                { name: 'Routes', id: 'routes', icon: '🛣️' },
                { name: 'Gallery', id: 'gallery', icon: '📸' },
                { name: 'Contact', id: 'contact', icon: '📞' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center space-x-4 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                      : 'text-white hover:text-yellow-300 hover:bg-white/10'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-lg">{item.name}</span>
                </button>
              ))}
              
              {/* Mobile CTA Button */}
              <button
                onClick={() => scrollToSection('contact')}
                className="mt-4 px-6 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 rounded-2xl font-bold hover:from-yellow-300 hover:to-orange-400 transform hover:scale-105 transition-all duration-300 shadow-lg text-center"
              >
                🚗 Book Your Ride Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform origin-left scale-x-0 transition-transform duration-200"
           style={{ transform: `scaleX(${isScrolled ? (window.scrollY / (document.body.scrollHeight - window.innerHeight)) : 0})` }}>
      </div>
    </header>
  );
};

export default Header;