import React from "react";
import { Flame, Trophy, TrendingUp, Users, Activity, Play } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 flex items-center overflow-hidden bg-brand-black"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-red blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-red blur-[130px]" />
      </div>

      {/* Grid Pattern Accent */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle, #FFFFFF 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-8">
            <div className="inline-flex items-center space-x-2 bg-brand-card/80 border border-white/10 px-3 py-1.5 rounded-full w-fit">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-white/90">
                IRONCORE CLUB TOKYO & NEW YORK
              </span>
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-black italic uppercase tracking-tighter text-white leading-[0.9] mb-4">
              SHAPE YOUR <br className="hidden sm:inline" />
              <span className="text-brand-red">
                ULTIMATE SELF
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-white/60 max-w-xl leading-relaxed">
              IronCore is not just a gym. It is an elite training ecosystem built for those who demand raw results. High-performance coaching, cutting-edge equipment, and a relentless community.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleScrollTo("membership")}
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-red font-display text-sm uppercase tracking-tighter font-black rounded-sm text-white hover:bg-white hover:text-black transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Start Free Trial
              </button>
              <button
                onClick={() => handleScrollTo("membership")}
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-white/20 hover:border-brand-red font-display text-sm uppercase tracking-tighter font-black rounded-sm text-white hover:bg-white/5 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                View Memberships
              </button>
            </div>

            {/* Micro stats banner for credibility */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-black italic text-brand-red">96%</span>
                <span className="text-xs uppercase tracking-wider text-white/50">Success Rate</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-black italic text-white">40+</span>
                <span className="text-xs uppercase tracking-wider text-white/50">Pro Coaches</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-black italic text-white">24/7</span>
                <span className="text-xs uppercase tracking-wider text-white/50">Elite Access</span>
              </div>
            </div>
          </div>

          {/* Hero Right Content - Premium Athlete Image with Layered Cards */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Geometric Accent Ring */}
            <div className="absolute inset-0 w-full h-full max-w-[450px] aspect-square rounded-full border border-white/5 animate-[spin_40s_linear_infinite] pointer-events-none" />
            <div className="absolute -top-10 -right-10 w-24 h-24 border-t-2 border-r-2 border-brand-red/20 pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 border-b-2 border-l-2 border-brand-red/20 pointer-events-none" />

            {/* Immersive Athlete Image */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-lg overflow-hidden bg-brand-dark border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop"
                alt="Elite athlete lifting weights at IronCore Gym"
                className="w-full h-full object-cover grayscale opacity-90 transition-all duration-700 hover:scale-105 hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
            </div>

            {/* Layered HTML/CSS Dashboard Cards */}
            
            {/* Card 1: Active Members (Top Left) */}
            <div className="absolute -top-4 -left-6 sm:-left-12 bg-brand-card/90 border border-white/15 p-3 rounded-2xl shadow-xl backdrop-blur-md flex items-center space-x-3 transform -rotate-3 hover:rotate-0 transition-all duration-300 max-w-[170px]">
              <div className="p-2 rounded bg-brand-red/10 text-brand-red">
                <Users className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="block text-xs text-white/50 font-mono">ACTIVE NOW</span>
                <span className="block font-display text-sm font-black text-white">12.4K+ MEMBERS</span>
              </div>
            </div>

            {/* Card 2: Calories burned (Top Right) */}
            <div className="absolute top-16 -right-6 sm:-right-8 bg-brand-red/90 border border-white/10 p-3.5 rounded-2xl shadow-xl flex items-center space-x-3 transform rotate-6 hover:rotate-0 transition-all duration-300 text-white max-w-[160px]">
              <div className="p-2 rounded bg-white/15">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block text-[10px] text-white/80 font-mono">ENERGY SPENT</span>
                <span className="block font-display text-sm font-black tracking-tight">854 KCAL</span>
              </div>
            </div>

            {/* Card 3: Workout Streak (Bottom Left) */}
            <div className="absolute bottom-16 -left-6 sm:-left-10 bg-brand-card/90 border border-white/15 p-3.5 rounded-2xl shadow-xl backdrop-blur-md flex items-center space-x-3 transform -rotate-6 hover:rotate-0 transition-all duration-300 max-w-[160px]">
              <div className="p-2 rounded bg-amber-500/10 text-amber-500">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] text-white/50 font-mono">STREAK</span>
                <span className="block font-display text-sm font-black text-white">24 DAYS INSANE</span>
              </div>
            </div>

            {/* Card 4: Weekly Progress Ring (Bottom Right) */}
            <div className="absolute -bottom-6 -right-4 sm:-right-10 bg-brand-card/95 border border-white/15 p-4 rounded-2xl shadow-2xl backdrop-blur-md flex items-center space-x-4 max-w-[190px] transform rotate-3 hover:rotate-0 transition-all duration-300">
              {/* Custom SVG Progress Ring */}
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="#2C2C2E"
                    strokeWidth="3.5"
                    fill="transparent"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="#EF4444"
                    strokeWidth="3.5"
                    fill="transparent"
                    strokeDasharray="125.6"
                    strokeDashoffset="25.12" /* 80% complete */
                  />
                </svg>
                <span className="absolute text-[10px] font-mono font-bold text-white">80%</span>
              </div>
              <div>
                <span className="block text-[10px] text-white/50 font-mono">WEEKLY TARGET</span>
                <span className="block font-display text-sm font-black text-white">4/5 WORKOUTS</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
