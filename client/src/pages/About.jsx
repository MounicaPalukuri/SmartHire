import React from 'react';
import { Target, Heart, Sparkles, Users } from 'lucide-react';
import teamCollaboration from '../assets/team_collaboration.png';

export default function About() {
  return (
    <div className="relative overflow-hidden bg-slate-950 min-h-screen text-slate-100 pb-20 px-6 py-12">
      {/* Animated ambient background */}
      <div className="absolute top-[10%] left-[-10%] w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-3xl animate-float -z-10"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl animate-float-reverse -z-10"></div>

      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Title Header */}
        <div className="text-center space-y-3 animate-slide-up stagger-1">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <Heart size={24} className="animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Our Story & Mission</h1>
          <p className="text-slate-400 text-sm max-w-lg mx-auto">
            Connecting builders and creators with teams that celebrate real capability.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up stagger-2">
          
          {/* Pillar 1 */}
          <div className="glass-card text-center p-6 space-y-3 group hover:border-emerald-500/30 transition-all duration-300">
            <Target className="mx-auto text-emerald-400 group-hover:scale-110 transition-transform" size={26} />
            <h4 className="font-bold text-white text-base">Fair Opportunities</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We eliminate traditional credentials and profile bias by allowing candidates to prove their capabilities directly with real challenges.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="glass-card text-center p-6 space-y-3 group hover:border-indigo-500/30 transition-all duration-300">
            <Heart className="mx-auto text-indigo-400 group-hover:scale-110 transition-transform" size={26} />
            <h4 className="font-bold text-white text-base">Growth Centered</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every attempt is a learning step. Receive customized tips from your Career Guide to master skills and expand your expertise.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="glass-card text-center p-6 space-y-3 group hover:border-amber-500/30 transition-all duration-300">
            <Sparkles className="mx-auto text-amber-400 group-hover:scale-110 transition-transform" size={26} />
            <h4 className="font-bold text-white text-base">Skills First</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We replace cold screening pipelines with smart scores, making candidate identification instant and hiring processes collaborative.
            </p>
          </div>

        </div>

        {/* Vision & Image split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-slide-up stagger-3">
          
          <div className="lg:col-span-7 glass-card space-y-4">
            <h3 className="text-2xl font-bold text-white">Why we built Smart Hire</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              We spent years observing how talented developers got hidden behind automated resume screening systems simply due to lacking certain buzzwords. At the same time, recruiters struggled to filter hundreds of applicants without simple metrics.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Smart Hire was created to balance the equation. We provide developers a path to prove their skills objectively and let their accomplishments shine. For recruiters, we compile real match stats and verification levels, saving time and creating better career matches.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group p-1.5">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-emerald-500/20 rounded-2xl blur-xl group-hover:scale-105 transition-all duration-500 -z-10"></div>
              <img 
                src={teamCollaboration} 
                alt="Approachable modern team illustration" 
                className="w-full max-w-[380px] h-auto object-contain rounded-2xl border border-white/10 shadow-2xl animate-float-reverse"
              />
            </div>
          </div>

        </div>

        {/* Founders */}
        <div className="glass-card animate-slide-up stagger-4">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Users className="text-indigo-400" size={20} />
            Executive Leadership
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-slate-900/60 border border-white/5 group hover:border-emerald-500/25 transition-all duration-300 hover:-translate-y-1">
              <h4 className="font-bold text-white text-base">Mounica Palukuri</h4>
              <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider block mt-1">Founder & CEO</span>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                Mounica has spent a decade in technical recruiting and operations. She oversees company strategy, product vision, and recruiter partnerships, bringing a human-first philosophy to technical career matching.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
