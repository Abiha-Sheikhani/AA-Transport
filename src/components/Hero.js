import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-24 gradient-bg text-white min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="floating-elements">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-glow">
                Reliable{" "}
                <span className="animate-typewriter block text-gradient-dark">
                  Transportation
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 font-light leading-relaxed">
                Safe, comfortable, and punctual pick & drop services for Iqra
                University students and staff.
                <span className="block mt-2">
                  Serving Gulshan to Gulshan-e-Maymar routes with excellence.
                </span>
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              <a
                href="#contact"
                className="cta-button hover-glow text-center relative overflow-hidden group"
              >
                <span className="relative z-10">🚗 Book Your Ride Now</span>
              </a>
              <a
                href="#routes"
                className="glass-effect text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 text-center hover-lift group"
              >
                <span className="group-hover:animate-pulse">
                  📍 View Routes
                </span>
              </a>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-3 gap-4 mt-12 animate-fade-in"
              style={{ animationDelay: "1s" }}
            >
              <div className="text-center glass-effect rounded-2xl p-4 hover-scale">
                <div className="text-2xl font-bold text-yellow-300">100+</div>
                <div className="text-sm text-blue-200">Happy Students</div>
              </div>
              <div className="text-center glass-effect rounded-2xl p-4 hover-scale">
                <div className="text-2xl font-bold text-yellow-300">99%</div>
                <div className="text-sm text-blue-200">On Time Rate</div>
              </div>
              <div className="text-center glass-effect rounded-2xl p-4 hover-scale">
                <div className="text-2xl font-bold text-yellow-300">24/7</div>
                <div className="text-sm text-blue-200">Support</div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <div className="relative animate-bounce-in">
              {/* Main Vehicle Illustration */}
              <div className="relative w-96 h-96">
                <div className="absolute inset-0 bg-white/10 rounded-full animate-ping"></div>
                <div className="absolute inset-4 bg-white/20 rounded-full animate-pulse"></div>
                <div className="absolute inset-8 glass-effect rounded-full flex items-center justify-center animate-float">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🚗</div>
                    <div className="text-white font-semibold text-lg">
                      AA Transport
                    </div>
                    <div className="text-blue-200 text-sm">Since 2015</div>
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <div
                className="absolute -top-4 -left-4 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center animate-float"
                style={{ animationDelay: "-1s" }}
              >
                <span className="text-2xl">⏰</span>
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center animate-float"
                style={{ animationDelay: "-2s" }}
              >
                <span className="text-xl">🛡️</span>
              </div>
              <div
                className="absolute top-1/2 -right-8 w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center animate-float"
                style={{ animationDelay: "-3s" }}
              >
                <span className="text-lg">💺</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
