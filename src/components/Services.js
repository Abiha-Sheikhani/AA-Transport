import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🚗',
      title: 'Daily Pick & Drop',
      description: 'Regular transportation services to and from Iqra University with flexible timing options.'
    },
    {
      icon: '💺',
      title: 'Comfortable Rides',
      description: 'Well-maintained vehicles with AC and comfortable seating for a pleasant journey.'
    },
    {
      icon: '⏰',
      title: 'Punctual Service',
      description: 'Always on time! We understand the importance of your schedule and classes.'
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Experienced drivers and safe vehicles ensuring your security throughout the journey.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Providing exceptional transportation services tailored to students' and staff needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover-scale transform transition-all duration-300 hover:shadow-xl service-card"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;