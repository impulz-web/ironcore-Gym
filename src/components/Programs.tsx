import React, { useState } from "react";
import { Clock, BarChart, ChevronRight, Apple, Leaf, Trophy, Activity, Info } from "lucide-react";
import { TrainingProgram } from "../types";

export default function Programs() {
  const [activeModalProgram, setActiveModalProgram] = useState<TrainingProgram | null>(null);

  const programs: TrainingProgram[] = [
    {
      id: "strength",
      name: "Strength Training",
      description: "Master barbell mechanics, powerlifting, and hypertrophy routines. Build absolute bone density and lean mass with expert coaching.",
      duration: "60 mins",
      difficulty: "Intermediate",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "weight-loss",
      name: "Weight Loss Catalyst",
      description: "Metabolic conditioning circuits paired with energetic interval systems designed to optimize energy expend and lean tone.",
      duration: "45 mins",
      difficulty: "Beginner",
      image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "hiit",
      name: "High Intensity (HIIT)",
      description: "Explosive athletic functional training, kettlebells, and battle ropes. Push cardiac capacities to the limit with high-density intervals.",
      duration: "40 mins",
      difficulty: "Advanced",
      image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "crossfit",
      name: "CrossFit Box",
      description: "Olympic weightlifting, high-intensity gymnastics, and functional workouts of the day (WODs). Build unrivaled dynamic versatility.",
      duration: "60 mins",
      difficulty: "Advanced",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "functional",
      name: "Functional Fitness",
      description: "Mobility mechanics, core stabilizers, and natural compound patterns. Realign posture and bulletproof joints against modern sedentary fatigue.",
      duration: "50 mins",
      difficulty: "Beginner",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "coaching",
      name: "Personal Coaching",
      description: "Bespoke 1-on-1 athletic training. Biomechanical assessment, periodized progression tracks, and persistent accountability metrics.",
      duration: "Custom",
      difficulty: "Intermediate",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section id="programs" className="bg-brand-black py-24 relative">
      <div className="absolute top-10 left-10 w-48 h-48 border-t border-l border-white/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            OUR TRAINING PROGRAMS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            FORGE YER DISCIPLINE
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
          <p className="font-sans text-white/60 mt-4 text-sm sm:text-base">
            Engineered workouts led by elite coaches. We do not offer quick-fixes. We promise systematic, athletic-grade programs mapped to produce tangible evolution.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {programs.map((prog) => (
            <div
              key={prog.id}
              className="group bg-[#121212] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-brand-red/50 hover:bg-[#1a1a1a] shadow-xl hover:shadow-brand-red/5"
            >
              {/* Image Container with Title Layer */}
              <div className="relative aspect-video overflow-hidden bg-brand-dark">
                <img
                  src={prog.image}
                  alt={prog.name}
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white">
                  {prog.name}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <p className="font-sans text-xs text-white/70 leading-relaxed min-h-[72px]">
                  {prog.description}
                </p>

                {/* Duration & Difficulty */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 text-xs font-mono text-white/50">
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-brand-red" />
                    <span>{prog.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <BarChart className="w-4 h-4 text-brand-red" />
                    <span>{prog.difficulty}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6">
                <button
                  onClick={() => setActiveModalProgram(prog)}
                  className="w-full py-2.5 bg-white/5 hover:bg-brand-red font-display text-[10px] uppercase tracking-widest font-black text-white hover:text-white rounded-lg transition-all duration-300 flex items-center justify-center space-x-1"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Feature: Nutrition Highlights */}
        <div className="bg-[#121212] border border-[#ffffff]/10 rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Highlights Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-brand-black/60 border border-white/5 p-4 rounded-xl text-center">
                <div className="mx-auto w-10 h-10 rounded-lg bg-[#E53E3E]/10 flex items-center justify-center text-brand-red mb-3">
                  <Apple className="w-5 h-5" />
                </div>
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">Macros Tracking</h4>
                <p className="font-sans text-[10px] text-white/50 mt-1">Calibrated nutrition plans for fuel efficiency.</p>
              </div>

              <div className="bg-brand-black/60 border border-white/5 p-4 rounded-xl text-center">
                <div className="mx-auto w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400 mb-3">
                  <Leaf className="w-5 h-5" />
                </div>
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">100% Organic Fuel</h4>
                <p className="font-sans text-[10px] text-white/50 mt-1">Sustain muscle tissue with pure botanicals.</p>
              </div>

              <div className="bg-brand-black/60 border border-white/5 p-4 rounded-xl text-center">
                <div className="mx-auto w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 mb-3">
                  <Trophy className="w-5 h-5" />
                </div>
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">Metabolic Speed</h4>
                <p className="font-sans text-[10px] text-white/50 mt-1">Optimizing thermogenesis to incinerate lipids.</p>
              </div>

              <div className="bg-brand-black/60 border border-white/5 p-4 rounded-xl text-center">
                <div className="mx-auto w-10 h-10 rounded-lg bg-brand-red/10 flex items-center justify-center text-brand-red mb-3">
                  <Activity className="w-5 h-5 animate-pulse" />
                </div>
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">Cell Hydration</h4>
                <p className="font-sans text-[10px] text-white/50 mt-1">Trace minerals and electrolytes for recovery.</p>
              </div>
            </div>

            {/* Description and Action */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
                PREMIUM RECOVERY & HYBRID FUEL
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                IRONBAR INTEGRATED NUTRITION
              </h3>
              <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed">
                Elite training requires elite nourishment. Every IronCore facility is integrated with our signature **IronBar Fuel Station**, delivering meticulously calculated macro-nutrient shakes, fresh pre-workout elixirs, and bespoke anti-inflammatory recovery blends.
              </p>
              <div className="p-4 bg-brand-black/40 border-l-2 border-brand-red text-xs text-white/60 font-mono flex items-start space-x-2">
                <Info className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                <span>
                  Our registered sports nutritionists analyze your blood markers and body mass stats to formulate daily tailored meal/supplement kits delivered directly to your home locker.
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Program Detail Modal */}
      {activeModalProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/80 backdrop-blur-sm">
          <div className="bg-brand-card border border-white/20 w-full max-w-lg rounded overflow-hidden shadow-2xl relative">
            <div className="aspect-video relative">
              <img
                src={activeModalProgram.image}
                alt={activeModalProgram.name}
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
              <button
                onClick={() => setActiveModalProgram(null)}
                className="absolute top-4 right-4 bg-black/60 border border-white/10 hover:bg-brand-red p-1.5 rounded text-white text-xs transition-colors"
              >
                Close
              </button>
              <div className="absolute bottom-4 left-4">
                <span className="font-mono text-xs bg-brand-red text-white px-2 py-0.5 rounded mr-2 uppercase tracking-widest">
                  {activeModalProgram.difficulty}
                </span>
                <span className="font-mono text-xs bg-white/15 text-white px-2 py-0.5 rounded uppercase tracking-widest">
                  {activeModalProgram.duration}
                </span>
                <h4 className="font-display text-2xl font-black uppercase text-white mt-2">
                  {activeModalProgram.name}
                </h4>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="font-sans text-xs text-white/80 leading-relaxed">
                Our signature <strong>{activeModalProgram.name}</strong> curriculum combines structural bio-mechanics with systemic metabolic adaptation. Perfect for individuals looking to shatter plateaus and secure functional mastery.
              </p>
              <div className="space-y-2">
                <span className="font-mono text-[10px] text-white/50 block uppercase tracking-widest">CLASS BLUEPRINTS:</span>
                <ul className="text-xs space-y-1.5 text-white/70 font-sans list-disc pl-4">
                  <li>Progressive Overload Tracking & periodic RM metric assessments</li>
                  <li>Metabolic window optimization via active post-cooldown protocol</li>
                  <li>Dedicated bio-mechanical review with specialized coaches</li>
                  <li>Integrated hydration & performance recovery tracking via companion app</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setActiveModalProgram(null);
                  const el = document.getElementById("membership");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-3 bg-brand-red text-white font-display text-xs uppercase tracking-widest font-black rounded-sm hover:bg-brand-red/90 transition-colors"
              >
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
