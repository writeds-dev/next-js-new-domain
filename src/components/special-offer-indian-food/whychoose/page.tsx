import React from 'react';
import { Check, Users, Star, Award, MapPin, Utensils, ArrowRight } from 'lucide-react'; // Added ArrowRight for the CTA buttons

const WhyChooseTabla = () => {
  const features = [
    {
      icon: <MapPin className="w-5 h-5" />,
      text: "USA-wide Indian catering services"
    },
    {
      icon: <Utensils className="w-5 h-5" />,
      text: "Custom menus for all dietary needs"
    },
    {
      icon: <Award className="w-5 h-5" />,
      text: "Transparent Indian food catering cost & flexible packages"
    },
    {
      icon: <Star className="w-5 h-5" />,
      text: "Vegetarian, vegan, Jain, Halal, Indo-Chinese & fusion menus"
    },
    {
      icon: <Users className="w-5 h-5" />,
      text: "Buffet, plated, live stations & full-service catering"
    },
    {
      icon: <Check className="w-5 h-5" />,
      text: "Trusted by 10,000+ guests nationwide"
    }
  ];

  const cities = ['Orlando', 'Tampa', 'Miami', 'Dallas', 'Chicago'];

  return (
    <section className=" py-16 lg:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-7xl mx-auto text-center mb-16 lg:mb-20">
          {/* Subtle change in header font to a premium size */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Why Choose Tabla's
            {/* Using a slightly more refined red-900 and a subtle underscore */}
            <span className="block text-red-800 mt-2 pb-1 relative">
              Indian Catering Services?
            </span>
          </h2>
          
          {/* Adjusted paragraph size and added emphasis */}
          <p className="text-xl lg:text-2xl text-gray-600 font-light leading-relaxed">
            Trusted nationwide by families, wedding planners, and corporate teams, Tabla is known for delivering{' '}
            <span className="font-semibold text-gray-800">authentic Indian catering services at scale</span>
            {' '}— from intimate dinners to 1,000+ guest events.
          </p>
        </div>

        {/* Location Badge - Enhanced with a cleaner gradient and shadow */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-white rounded-3xl p-6 lg:p-8 border border-red-200 shadow-xl shadow-red-50/50">
            <p className="text-gray-700 text-center text-lg lg:text-xl leading-relaxed">
              Whether you're hosting in{' '}
              {cities.map((city, index) => (
                <React.Fragment key={city}>
                  <span className="font-bold text-red-800">{city}</span>
                  {index < cities.length - 1 && (
                    <span className="text-gray-500">
                      {index === cities.length - 2 ? ', or ' : ', '}
                    </span>
                  )}
                </React.Fragment>
              ))}
              {' '}anywhere in the USA, our catering team brings{' '}
              <span className="font-extrabold text-gray-900">restaurant-quality Indian cuisine</span>
              {' '}directly to your venue.
            </p>
          </div>
        </div>

        {/* What Sets Us Apart */}
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              What Sets Tabla Apart
            </h3>
            {/* Cleaner separator */}
            <div className="w-20 h-1 bg-red-800 mx-auto rounded-full opacity-75"></div>
          </div>

          {/* Features Grid - Elevated design for each card */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                // Elevated card design: subtle background, rounded corners, and a premium shadow on hover
                className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-2xl hover:border-red-600 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  {/* Icon container: More prominence and a modern circle shape */}
                  <div className="flex-shrink-0 w-12 h-12 bg-red-800 text-white rounded-full flex items-center justify-center group-hover:bg-red-700 transition-colors duration-300">
                    {feature.icon}
                  </div>
                  {/* Feature text: Slightly more prominent font */}
                  <p className="text-gray-800 text-lg font-semibold leading-snug pt-1.5">
                    {feature.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons - Premium, modern buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {/* Primary Button: Deep red, bold, clear hover effect */}
            <button className="group bg-red-800 text-white px-10 py-4 rounded-xl font-bold text-xl hover:bg-red-900 transition-all duration-300 shadow-xl shadow-red-500/30 transform hover:scale-[1.02] w-full sm:w-auto min-w-[200px]">
              <span className="flex items-center justify-center gap-3">
                Check Availability
                {/* Replaced '→' with a styled ArrowRight icon */}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            
            {/* Secondary Button: Clean outline, strong red text */}
            <button className="group bg-white text-red-800 border-2 border-red-800 px-10 py-4 rounded-xl font-bold text-xl hover:bg-red-50 transition-all duration-300 w-full sm:w-auto min-w-[200px]">
              <span className="flex items-center justify-center gap-3">
                Get Pricing Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>

          {/* Trust Badge - More refined design */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 bg-white px-8 py-3 rounded-full border border-red-200 shadow-lg shadow-gray-100/50">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    // Adjusted gradient for a more premium look
                    className="w-9 h-9 bg-gradient-to-br from-red-700 to-orange-500 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-extrabold shadow-md"
                  >
                    {i === 4 ? '10k' : '★'}
                  </div>
                ))}
              </div>
              <span className="text-gray-700 text-lg font-medium">
                Trusted by <span className="text-red-800 font-extrabold">10,000+</span> satisfied guests
              </span>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default WhyChooseTabla;