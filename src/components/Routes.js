import React from 'react';

const Routes = () => {
  const routes = [
    {
      name: 'Morning Pickup',
      stops: [
        'Gulshan',
        'Gulshan-e-Maymar',
        'Scheme 33',
        'Gulzar Hijri Highway',
        'Iqra University'
      ],
      timing: 'According to University Schedule'
    },
    {
      name: 'Evening Dropoff',
      stops: [
        'Iqra University',
        'Gulzar Hijri Highway',
        'Scheme 33',
        'Gulshan-e-Maymar',
        'Gulshan'
      ],
      timing: 'According to University Schedule'
    }
  ];

  return (
    <section id="routes" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Routes</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Serving the most convenient routes for Iqra University students and staff
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {routes.map((route, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 hover-scale route-item">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">{route.name}</h3>
              <div className="space-y-4">
                {route.stops.map((stop, stopIndex) => (
                  <div key={stopIndex} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                      stopIndex === 0 || stopIndex === route.stops.length - 1 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white text-blue-600 border-2 border-blue-600'
                    }`}>
                      {stopIndex === 0 ? '🚩' : stopIndex === route.stops.length - 1 ? '🎓' : '📍'}
                    </div>
                    <span className="text-lg text-gray-700">{stop}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-white rounded-lg">
                <p className="text-gray-600 text-center">
                  <strong>Timing:</strong> {route.timing}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-yellow-800 mb-4">Important Notice</h3>
          <p className="text-lg text-yellow-700">
            🚨 Sunday service is available with separate charges. Please contact for Sunday transportation arrangements.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Routes;