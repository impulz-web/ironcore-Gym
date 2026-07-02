import React, { useState, useEffect } from "react";
import { ShieldAlert, Award, Star, Settings, Calendar, ArrowRight, Activity, Cpu } from "lucide-react";

export default function WhyIronCore() {
  const [progress, setProgress] = useState({ strength: 0, stamina: 0, recovery: 0 });

  // Simulate progress ring filling up on component load
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress({ strength: 88, stamina: 94, recovery: 78 });
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const coreReasons = [
    {
      id: 1,
      title: "CERTIFIED COACHES",
      icon: Award,
      desc: "Our training personnel hold advanced degrees in kinesiology and elite-level certifications (CSCS, NASM-PES). No amateur trainers allowed."
    },
    {
      id: 2,
      title: "MODERN EQUIPMENT",
      icon: Cpu,
      desc: "Train on cutting-edge biomechanically optimized machines, bespoke Eleiko plates, Watson dumbbells, and Keiser pneumatic systems."
    },
    {
      id: 3,
      title: "NUTRITION SUPPORT",
      icon: Activity,
      desc: "Get personalized macro targets, blood-marker analyses, and daily meal plans synced with our active shake fuel station."
    },
    {
      id: 4,
      title: "FLEXIBLE MEMBERSHIP",
      icon: Calendar,
      desc: "Zero hidden contracts, simple digital freezing procedures, and multi-club international entry cards."
    }
  ];

  return (
    <section id="why-ironcore" className="bg-[#0A0A0A] py-24 relative overflow-hidden">
      {/* Visual glowing elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Content - Why IronCore with 4 Cards */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
                WHY CHOOSE IRONCORE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
                THE ELITE STANDARD
              </h2>
              <div className="h-1.5 w-24 bg-brand-red mt-4" />
            </div>

            <p className="font-sans text-white/60 text-sm sm:text-base leading-relaxed">
              We did not build IronCore to match current commercial fitness trends. We built it to dismantle them. We believe in raw effort, premium environments, and precision engineering.
            </p>

            {/* 4 Premium Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {coreReasons.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="p-5 bg-[#121212] border border-white/10 hover:border-brand-red/40 rounded-2xl transition-all duration-300 group shadow-lg"
                  >
                    <div className="bg-brand-red/10 w-10 h-10 rounded-xl flex items-center justify-center text-brand-red mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-white/50 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Content - Premium Feature: Animated Workout Progress Rings */}
          <div className="lg:col-span-5 bg-[#121212] border border-white/10 p-8 rounded-2xl relative overflow-hidden flex flex-col justify-center shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="text-center mb-8">
              <span className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-widest">
                REAL-TIME ATHLETE ENGINE
              </span>
              <h3 className="font-display text-xl font-black italic text-white uppercase mt-1">
                BIOMECHANICAL METRICS
              </h3>
            </div>

            <div className="flex flex-col space-y-8">
              {/* Ring 1: Strength Progression */}
              <div className="flex items-center justify-between bg-brand-black/40 border border-white/5 p-4 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="26" stroke="#222" strokeWidth="4" fill="transparent" />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        stroke="#EF4444"
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray="163.28"
                        strokeDashoffset={163.28 - (163.28 * progress.strength) / 100}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute font-mono text-xs font-bold text-white">{progress.strength}%</span>
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-bold uppercase text-white">Power output</h4>
                    <p className="font-sans text-[10px] text-white/50">Myofibrillar hypertrophy scale</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-brand-red font-bold">+12% vs last week</span>
              </div>

              {/* Ring 2: Stamina Progression */}
              <div className="flex items-center justify-between bg-brand-black/40 border border-white/5 p-4 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="26" stroke="#222" strokeWidth="4" fill="transparent" />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        stroke="#EF4444"
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray="163.28"
                        strokeDashoffset={163.28 - (163.28 * progress.stamina) / 100}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute font-mono text-xs font-bold text-white">{progress.stamina}%</span>
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-bold uppercase text-white">VO2 MAX CAPACITY</h4>
                    <p className="font-sans text-[10px] text-white/50">Mitochondrial lipid threshold</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-brand-red font-bold">Peak level</span>
              </div>

              {/* Ring 3: Recovery Efficiency */}
              <div className="flex items-center justify-between bg-brand-black/40 border border-white/5 p-4 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="26" stroke="#222" strokeWidth="4" fill="transparent" />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        stroke="#EF4444"
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray="163.28"
                        strokeDashoffset={163.28 - (163.28 * progress.recovery) / 100}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute font-mono text-xs font-bold text-white">{progress.recovery}%</span>
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-bold uppercase text-white">RECOVERY RATE</h4>
                    <p className="font-sans text-[10px] text-white/50">Parasympathetic nervous recovery</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-brand-red font-bold">Fast recharge</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-white/40">
              <span>METRICS UPDATED 1 MIN AGO</span>
              <span className="flex items-center text-brand-red hover:underline cursor-pointer">
                VIEW DETAILED CHARTS <ArrowRight className="w-3 h-3 ml-1" />
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
