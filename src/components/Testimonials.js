import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ahmed Raza",
      role: "Iqra University Student",
      text: "AA Transport has been my reliable ride for 2 years. Always on time and very comfortable!",
      rating: 5
    },
    {
      name: "Sara Khan",
      role: "Faculty Member",
      text: "Professional service with great drivers. Makes my commute to university stress-free.",
      rating: 5
    },
    {
      name: "Bilal Ahmed",
      role: "Regular Customer",
      text: "Best transport service in Gulshan area. Affordable and always punctual.",
      rating: 4
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up stagger-1">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 hover-lift group relative overflow-hidden"
            >
              {/* Rating Stars */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span 
                    key={i}
                    className={`text-xl ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'} transition-transform group-hover:scale-110`}
                    style={{transitionDelay: `${i * 100}ms`}}
                  >
                    ⭐
                  </span>
                ))}
              </div>
              
              {/* Testimonial Text */}
              <p className="text-gray-700 text-lg mb-6 italic relative z-10">
                "{testimonial.text}"
              </p>
              
              {/* Customer Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name[0]}
                </div>
                <div>
                  <div className="font-bold text-gray-800">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl"></div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-8 text-gray-600">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">✅</span>
              <span>Verified Service</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🛡️</span>
              <span>Insured</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⭐</span>
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;