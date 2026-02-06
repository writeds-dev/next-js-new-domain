import React from 'react';
import { Check, Linkedin, Languages } from 'lucide-react';

const SkillsSection = () => {
  const skills = [
    "Data Structures", "Programming Principles", "File Management", 
    "Computational Logic", "Data Import/Export", "Scripting", 
    "Object Oriented Programming (OOP)", "Computer Programming", "Computer Science"
  ];

  const tools = ["Integrated Development Environments", "Python Programming", "Data Persistence"];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 font-sans">
      <div className="max-w-4xl space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">What you'll learn</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            <LearningPoint text="Automate everyday, repetitive tasks using python scripts" />
            <LearningPoint text="Create engaging, graphical based programs using PyGame" />
            <LearningPoint text="Develop a firm foundation of Computer Science concepts you can bring to any language you learn" />
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Skills you'll gain</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="px-4 py-2 bg-[#E1F1FF] text-slate-700 text-sm font-medium rounded-full hover:bg-blue-200 transition-colors cursor-default">
                {skill}
              </span>
            ))}
            <button className="text-blue-600 font-bold text-sm underline ml-2">Show all</button>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Tools you'll learn</h2>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span key={tool} className="px-4 py-2 bg-[#F1F3F5] text-slate-700 text-sm font-medium rounded-full">
                {tool}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Details to know</h2>
          <div className="flex flex-wrap gap-16">
            <div className="flex gap-4 items-start">
              <div className="bg-blue-100 p-2 rounded">
                 <Linkedin className="w-5 h-5 text-blue-700 fill-blue-700" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Shareable certificate</p>
                <p className="text-sm text-slate-500">Add to your LinkedIn profile</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-slate-100 p-2 rounded">
                 <Languages className="w-5 h-5 text-slate-700" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Taught in English</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const LearningPoint = ({ text }:any) => (
  <div className="flex gap-3 items-start">
    <Check className="w-5 h-5 text-slate-900 flex-shrink-0 mt-0.5" />
    <p className="text-slate-700 text-[15px] leading-relaxed font-medium">{text}</p>
  </div>
);

export default SkillsSection;