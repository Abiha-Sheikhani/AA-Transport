import React from 'react';

const Gallery = () => {
  const galleryImages = [
    {
      emoji: '🚗',
      title: 'Comfortable Vehicles',
      description: 'Well-maintained AC cars and vans'
    },
    {
      emoji: '🎓',
      title: 'Student Friendly',
      description: 'Special services for university students'
    },
    {
      emoji: '🛣️',
      title: 'Multiple Routes',
      description: 'Covering all major areas'
    },
    {
      emoji: '⏰',
      title: 'Punctual Service',
      description: 'Always on time pickup and drop'
    },
    {
      emoji: '🛡️',
      title: 'Safety First',
      description: 'Priority on passenger safety'
    },
    {
      emoji: '💬',
      title: '24/7 Support',
      description: 'Always available for assistance'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Our Service Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up stagger-1">
            Experience the quality and comfort we provide to our valued customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 text-center hover-3d group relative overflow-hidden"
            >
              {/* Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Emoji */}
              <div className="text-6xl mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500">
                {item.emoji}
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
                  {item.description}
                </p>
              </div>
              
              {/* Hover Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-300 rounded-3xl transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-3xl p-8 hover-lift">
            <div className="text-4xl mb-4">🌟</div>
            <h3 className="text-2xl font-bold mb-4">Premium Service</h3>
            <p className="text-blue-100">Luxury vehicles with premium amenities for comfortable rides</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-blue-500 text-white rounded-3xl p-8 hover-lift">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-4">Fast Response</h3>
            <p className="text-green-100">Quick booking confirmation and instant customer support</p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-3xl p-8 hover-lift">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-4">Precision Timing</h3>
            <p className="text-orange-100">Accurate pickup and dropoff times for your convenience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;