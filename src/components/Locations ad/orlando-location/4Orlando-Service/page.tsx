import React from 'react';
import { CheckCircle2,Award } from 'lucide-react';

const AboutSection = () => {
  const points = [
    "Slow-cooked curries ",
    "Aromatic rice & biryanis ",
    "Tandoor-grilled specialties",
    "Freshly prepared breads ",
    "Robust vegetarian options "
  ];

  return (
    <section className="max-w-7xl mx-auto py-20 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Image Section (1/3rd width approx) */}
        <div className="lg:col-span-4 relative">
          <div className="rounded-lg overflow-hidden h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" 
              alt="Modern Villa" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Center Content Section */}
        <div className="lg:col-span-4 flex flex-col gap-6 pt-4">
          <div className="space-y-2">
            <h1 className="text-white text-4xl font-bold leading-tight">
            A Catering Menu Guests Remember 
            </h1>
          </div>

          <h3 className="text-white font-semibold text-lg leading-relaxed">
          Tabla’s catering menu features Indian dishes that balance comfort, flavor, and presentation. 
          </h3>



          <ul className="space-y-3">
            {points.map((point, index) => (
              <li key={index} className="flex items-center gap-3 text-white font-medium">
                <CheckCircle2 className="w-5 h-5 text-red-800" />
                {point}
              </li>
            ))}
          </ul>

          <button className="bg-white text-black text-xl px-8 py-3 w-fit rounded-sm transition-colors mt-4">
          View the Indian Catering Menu 
          </button>
        </div>

        {/* Right Image & Stats Section */}
        <div className="lg:col-span-4 relative">
          
          {/* Circular Badge - Top Right */}
          <div className="absolute -top-16 right-10 z-20 w-32 h-32 flex items-center justify-center">

             <div className="bg-white rounded-full p-3 shadow-lg border border-blue-100">
                <Award className="w-8 h-8 text-blue-600" />
             </div>
          </div>

          {/* Right Image */}
          <div className="rounded-lg overflow-hidden h-[350px] mb-6">
            <img 
              src="/shared/jacksonville/lets-make-small2.webp" 
              alt="Pool side villa" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;