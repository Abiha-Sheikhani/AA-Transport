import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="floating-elements">
        <div className="floating-element bg-blue-100"></div>
        <div className="floating-element bg-purple-100"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            About AA Transport
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up stagger-1">
            With years of experience in transportation services, we provide reliable and comfortable 
            rides for Iqra University students and staff.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 text-center hover-3d">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Mission</h3>
                <p className="text-gray-600">Provide safe, punctual, and comfortable transportation services</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 text-center hover-3d">
                <div className="text-4xl mb-4">👁️</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Vision</h3>
                <p className="text-gray-600">Become the most trusted transport service in Karachi</p>
              </div>
              
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 text-center hover-3d">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Values</h3>
                <p className="text-gray-600">Safety, Reliability, Comfort, Punctuality</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 text-center hover-3d">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Growth</h3>
                <p className="text-gray-600">Expanding services to more areas</p>
              </div>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 hover-lift">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Why Choose Us?</h3>
              
              <div className="space-y-4">
                {[
                  { icon: '🛡️', text: 'Fully insured and licensed service' },
                  { icon: '👨‍💼', text: 'Experienced and professional drivers' },
                  { icon: '⏰', text: 'Strict adherence to schedules' },
                  { icon: '💰', text: 'Competitive and transparent pricing' },
                  { icon: '📞', text: '24/7 customer support' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      {item.icon}
                    </div>
                    <span className="text-gray-700 font-medium group-hover:text-blue-600 transition-colors">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {[
            { number: '500+', label: 'Happy Students' },
            { number: '99%', label: 'On Time Rate' },
            { number: '50+', label: 'Daily Rides' },
            { number: '4.9', label: 'Rating' }
          ].map((stat, index) => (
            <div key={index} className="text-center glass-card p-6 hover-lift">
              <div className="counter animate-fade-in-up" style={{animationDelay: `${index * 0.2}s`}}>
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;