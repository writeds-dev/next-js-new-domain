"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, Users, ArrowLeft, CheckCircle, ShieldCheck, ShoppingCart, Globe, Award, ArrowRight } from 'lucide-react';
import Link from 'next/link';
interface Course {
  id: number;
  title: string;
  provider: string;
  image: string;
  rating: number;
  students: string;
  duration: string;
  category: string;
  price: string;
  description: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "Google Data Analytics Professional Certificate",
    provider: "Google",
    image: "/Home/4.png",
    rating: 4.8,
    students: "1.2M",
    duration: "6 Months",
    category: "Data Science",
    price: "$49.00",
    description: "Gain an immersive understanding of the practices and processes used by a junior or associate data analyst in their day-to-day job. Learn key analytical skills (data cleaning, analysis, visualization) and tools (SQL, R, Tableau)."
  },
  {
    id: 2,
    title: "IBM Full Stack Software Developer",
    provider: "IBM",
    image: "/Home/3.png",
    rating: 4.7,
    students: "800K",
    duration: "10 Months",
    category: "Software Engineering",
    price: "$59.00",
    description: "Master the cloud-native full stack development with Java, Python, and AI tools. Build your portfolio with hands-on projects including web apps and microservices."
  },
  {
    id: 3,
    title: "Machine Learning Specialization",
    provider: "Stanford University",
    image: "/Home/5.png",
    rating: 4.9,
    students: "2.5M",
    duration: "3 Months",
    category: "Artificial Intelligence",
    price: "$79.00",
    description: "Break into the field of Artificial Intelligence. Learn the most important foundational machine learning concepts and build real-world AI applications."
  },
  {
    id: 4,
    title: "Financial Markets and Investment Strategy",
    provider: "Yale University",
    image: "/Home/6.png",
    rating: 4.8,
    students: "500K",
    duration: "4 Months",
    category: "Business",
    price: "$39.00",
    description: "An overview of the ideas, methods, and institutions that permit human society to manage risks and foster enterprise. Description of financial practices with analysis of future prospects."
  }
];

export default function Course() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  useEffect(() => {
    if (selectedCourse) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedCourse]);

  return (
    <section className="bg-white py-12 md:py-24 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {!selectedCourse ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-16">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Top Rated Programs
                  </span>
                </div>
                <h2 className="text-2xl md:text-5xl text-gray-900 mb-4 tracking-tighter">
                  Start Your <span className="text-blue-600">Learning</span> Journey
                </h2>
                <p className="text-gray-500 font-base text-lg leading-relaxed">
                  Build job-ready skills with world-class curriculum designed by industry leaders.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {courses.map((course) => (
                  <motion.div
                    key={course.id}
                    layoutId={`image-${course.id}`}
                    onClick={() => setSelectedCourse(course)}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 shadow-sm ring-1 ring-gray-100">
                      <Image
                        src={course.image}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2 block">
                      {course.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm font-bold text-gray-400">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-gray-900">{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {course.duration}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-20 flex justify-center">
  <Link href="/courses" className="no-underline">
    <button className="group flex items-center gap-3 bg-gray-900 text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-blue-600 transition-all shadow-xl shadow-gray-200 cursor-pointer">
      See all courses
      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </button>
  </Link>
</div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-slate-50 overflow-y-auto"
            >
              <div className="max-w-7xl mx-auto px-6 py-8 md:py-16">
                {/* Back Button */}
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="group flex items-center gap-2 text-slate-500 font-bold mb-10 hover:text-blue-600 transition-all"
                >
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="text-sm uppercase tracking-widest">Back to Catalog</span>
                </button>

                <div className="grid lg:grid-cols-12 gap-12 items-start">
                  
                  <div className="lg:col-span-7 space-y-10">
                    <motion.div 
                      layoutId={`image-${selectedCourse.id}`}
                      className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white"
                    >
                      <Image
                        src={selectedCourse.image}
                        alt={selectedCourse.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm">
                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{selectedCourse.category}</span>
                      </div>
                    </motion.div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Learners', val: selectedCourse.students, icon: Users, color: 'text-blue-600' },
                        { label: 'Duration', val: selectedCourse.duration, icon: Clock, color: 'text-emerald-600' },
                        { label: 'Language', val: 'English', icon: Globe, color: 'text-purple-600' },
                        { label: 'Certificate', val: 'Included', icon: Award, color: 'text-amber-600' },
                      ].map((stat) => (
                        <div key={stat.label} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
                          <stat.icon className={`w-6 h-6 ${stat.color} mb-3`} />
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                          <p className="text-md font-black text-slate-900">{stat.val}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                      <h4 className="text-xl font-black text-slate-900 mb-4">About this course</h4>
                      <p className="text-slate-500 text-lg leading-relaxed font-medium italic">
                        "{selectedCourse.description}"
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Checkout Card */}
                  <div className="lg:col-span-5 sticky top-10">
                    <div className="bg-white p-4 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100">
                      <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white">
                        <div className="flex justify-between items-start mb-10">
                          <div className="space-y-2">
                            <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                              {selectedCourse.provider}
                            </span>
                            <h3 className="text-2xl font-black leading-tight tracking-tight">
                              {selectedCourse.title}
                            </h3>
                          </div>
                          <div className="bg-blue-600 p-4 rounded-2xl shadow-lg shadow-blue-900/50">
                            <ShoppingCart className="w-6 h-6" />
                          </div>
                        </div>

                        <div className="flex items-baseline gap-2 mb-10">
                          <span className="text-5xl font-black tracking-tighter">{selectedCourse.price}</span>
                          <span className="text-slate-400 text-sm font-bold">/ One-time</span>
                        </div>

                        <div className="space-y-5 mb-10">
                          {[
                            'Full lifetime professional access',
                            'Verified industry certificate',
                            'Job-ready portfolio projects',
                            'Instructor community support'
                          ].map((item) => (
                            <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-300">
                              <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                              {item}
                            </div>
                          ))}
                        </div>

                        <button className="w-full bg-white text-slate-900 py-5 rounded-2xl font-black text-lg hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-[0.98]">
                          Secure Enrollment
                        </button>
                        
                        <div className="mt-8 flex flex-col items-center gap-3 pt-6 border-t border-white/10">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            <ShieldCheck className="w-4 h-4 text-emerald-500" /> 
                            30-Day Money-Back Guarantee
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}