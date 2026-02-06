"use client";

import React from 'react';
import Image from 'next/image';
import { Star, BarChart, Clock, Calendar, HelpCircle } from 'lucide-react';
import SkillsSection from '@/components/Courses/Desc/page';
import Course from '@/components/Courses/Courses/page';

const CourseHeroBanner = () => {
  return (
    <>
      <section className="relative bg-[#F0F7FF] pt-16 pb-32 overflow-hidden font-sans">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute right-[-10%] top-[10%] w-[500px] h-[500px] border-[60px] border-slate-900 rounded-full" />
          <div className="absolute right-[5%] top-[20%] w-[400px] h-[400px] border-[40px] border-blue-600 rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Programming in Python: A Hands-on <br /> Introduction Specialization
            </h1>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Hands-on introduction to Python Programming. Code and run your first Python program in minutes without installing anything!
            </p>

            <div className="flex items-center gap-3 mb-10">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative">
                  <Image src="https://i.pravatar.cc/150?u=1" alt="instructor" fill className="object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative">
                  <Image src="https://i.pravatar.cc/150?u=2" alt="instructor" fill className="object-cover" />
                </div>
              </div>
              <p className="text-sm font-medium text-slate-700">
                Instructors: <span className="underline cursor-pointer">Dev</span> <span className="text-slate-400">+1 more</span>
              </p>
            </div>

            <div className="mb-20">
              <button className="bg-[#0056D2] hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-bold transition-all shadow-lg">
                <div className="text-lg text-left">Enroll</div>
                <div className="text-[10px] font-normal opacity-80 uppercase tracking-widest">Starts Feb 6</div>
              </button>
            </div>

            <div className="flex items-center gap-4 text-sm font-bold">
              <span className="text-slate-900">11,546 already enrolled</span>
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1">
                <span className="text-slate-400">Included with</span>
                <span className="text-blue-600 uppercase tracking-tighter italic">Coursera Plus</span>
                <span className="underline text-blue-600 ml-2 cursor-pointer font-normal">Learn more</span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-16 left-6 right-6 max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100 flex flex-wrap md:flex-nowrap divide-y md:divide-y-0 md:divide-x divide-slate-100 overflow-hidden">
              
              <div className="flex-1 p-8 flex gap-4 items-start hover:bg-slate-50 transition-colors">
                <Star className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 underline decoration-slate-300 underline-offset-4 mb-1">4 course series</p>
                  <p className="text-[11px] text-slate-400 font-medium leading-snug">Get in-depth knowledge of a subject</p>
                </div>
              </div>

              <div className="flex-1 p-8 flex gap-4 items-start hover:bg-slate-50 transition-colors">
                <div className="text-blue-600 font-bold text-lg leading-none">4.4 <Star className="inline w-4 h-4 fill-blue-600" /></div>
                <div>
                  <p className="text-[11px] text-slate-400 font-medium leading-snug">from 374 reviews of courses in this program</p>
                </div>
              </div>

              <div className="flex-1 p-8 flex gap-4 items-start hover:bg-slate-50 transition-colors">
                <BarChart className="w-6 h-6 text-slate-400 flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">Beginner level</p>
                  <p className="text-[11px] text-slate-400 font-medium leading-snug">Recommended experience</p>
                </div>
              </div>

              <div className="flex-1 p-8 flex gap-4 items-start hover:bg-slate-50 transition-colors">
                <Clock className="w-6 h-6 text-slate-400 flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">4 weeks to complete</p>
                  <p className="text-[11px] text-slate-400 font-medium leading-snug">at 10 hours a week</p>
                </div>
              </div>

              <div className="flex-1 p-8 flex gap-4 items-start hover:bg-slate-50 transition-colors">
                <Calendar className="w-6 h-6 text-slate-400 flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">Flexible schedule</p>
                  <p className="text-[11px] text-slate-400 font-medium leading-snug">Learn at your own pace</p>
                </div>
              </div>
            </div>
          </div>

          <div className="fixed bottom-10 right-10 z-[100]">
            <button className="bg-[#E1F4FF] border border-blue-200 px-6 py-3 rounded-full flex items-center gap-3 shadow-lg hover:shadow-xl transition-all group">
              <span className="text-slate-700 text-sm font-bold">Ask Coursera</span>
              <div className="bg-white p-2 rounded-full border border-blue-100 flex items-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <HelpCircle className="w-4 h-4" />
                <span className="text-[10px] font-bold">Is this right for me?</span>
              </div>
            </button>
          </div>
        </div>
      </section>
     <div className='bg-white'>
         <SkillsSection />
         <Course/>
     </div>
    </>
  );
}

export default CourseHeroBanner;