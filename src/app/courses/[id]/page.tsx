"use client";
import { useParams } from 'next/navigation';
import { courses } from '@/data/courses';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Users, Clock, Globe, Award, ShoppingCart, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function CourseDetailPage() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id); // URL se id match karega

  if (!course) return <div className="h-screen flex items-center justify-center font-black">Course Not Found</div>;

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans">
      {/* 1. HOME BANNER SECTION */}
      <section className="relative bg-slate-900 pt-20 pb-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <Link href="/courses" className="inline-flex items-center gap-2 text-slate-400 font-bold mb-12 hover:text-white transition-all text-xs uppercase tracking-[0.2em]">
            <ArrowLeft className="w-4 h-4" /> BACK TO CATALOG
          </Link>

          <div className="max-w-4xl">
            <span className="text-blue-400 font-black uppercase tracking-widest text-[10px] mb-4 block">
              {course.provider} Professional Certificate
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-8 tracking-tighter">
              {course.title}
            </h1>
            <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl font-medium">
              {course.description}
            </p>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTENT AREA */}
      <main className="max-w-7xl mx-auto px-6 -mt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            {/* Visual Preview */}
            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white ring-1 ring-slate-100">
              <Image src={course.image} alt={course.title} fill className="object-cover" />
            </div>

            {/* Stats Bento */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatItem icon={<Users className="w-6 h-6" />} label="Learners" value={course.students} />
              <StatItem icon={<Clock className="w-6 h-6" />} label="Duration" value={course.duration} />
              <StatItem icon={<Globe className="w-6 h-6" />} label="Language" value="English" />
              <StatItem icon={<Award className="w-6 h-6" />} label="Certificate" value="Included" />
            </div>
          </div>

          {/* 3. STICKY CHECKOUT SIDEBAR */}
          <div className="lg:col-span-5 sticky top-10">
            <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white shadow-2xl">
              <div className="flex justify-between items-start mb-10">
                <span className="text-6xl font-black tracking-tighter">{course.price}</span>
                <div className="bg-blue-600 p-4 rounded-2xl"><ShoppingCart className="w-6 h-6 text-white" /></div>
              </div>
              <button className="w-full bg-white text-slate-900 py-6 rounded-3xl font-black text-xl hover:bg-blue-600 hover:text-white transition-all">
                SECURE ENROLLMENT
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatItem({ icon, label, value }: any) {
  return (
    <div className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center">
      <div className="text-blue-600 mb-4">{icon}</div>
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-lg font-black text-slate-900">{value}</p>
    </div>
  );
}