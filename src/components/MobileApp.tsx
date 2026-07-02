import React, { useState } from "react";
import { Smartphone, Activity, Calendar, Award, Flame, Apple, BarChart2, ShieldAlert } from "lucide-react";

export default function MobileApp() {
  const [activeAppScreen, setActiveAppScreen] = useState<"workout" | "meal" | "analytics">("workout");

  return (
    <section id="mobile-app" className="bg-[#0A0A0A] py-24 relative overflow-hidden border-b border-white/5">
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block: Description & Screen Toggle Options */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
                IRONCORE APP COMPANION
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
                COMPANION POCKET SYSTEM
              </h2>
              <div className="h-1.5 w-24 bg-brand-red mt-4" />
            </div>

            <p className="font-sans text-white/60 text-sm sm:text-base leading-relaxed">
              Unlock the absolute potential of your membership with the proprietary IronCore companion application. Available exclusively for premium and elite members on iOS & Android. Track loads, secure meal formulas, book coaching workspaces, and synchronize dynamic biomechanical analytics.
            </p>

            {/* Interactive feature toggles */}
            <div className="space-y-4">
              <button
                onClick={() => setActiveAppScreen("workout")}
                className={`w-full p-4 border rounded-2xl text-left transition-all flex items-center justify-between shadow-md ${
                  activeAppScreen === "workout"
                    ? "border-brand-red bg-brand-red/5"
                    : "border-white/10 hover:border-white/20 bg-[#121212]"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-brand-red/10 text-brand-red rounded-xl">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">Workout tracking</h4>
                    <p className="font-sans text-[10px] text-white/50">Log sets, barbell velocity targets, and Rest durations.</p>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${activeAppScreen === "workout" ? "bg-brand-red" : "bg-transparent"}`} />
              </button>

              <button
                onClick={() => setActiveAppScreen("meal")}
                className={`w-full p-4 border rounded-2xl text-left transition-all flex items-center justify-between shadow-md ${
                  activeAppScreen === "meal"
                    ? "border-brand-red bg-brand-red/5"
                    : "border-white/10 hover:border-white/20 bg-[#121212]"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-brand-red/10 text-brand-red rounded-xl">
                    <Apple className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">Meal & Macro Planner</h4>
                    <p className="font-sans text-[10px] text-white/50">Auto-tailored formulas optimized for tissue hypertrophy or fat catabolism.</p>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${activeAppScreen === "meal" ? "bg-brand-red" : "bg-transparent"}`} />
              </button>

              <button
                onClick={() => setActiveAppScreen("analytics")}
                className={`w-full p-4 border rounded-2xl text-left transition-all flex items-center justify-between shadow-md ${
                  activeAppScreen === "analytics"
                    ? "border-brand-red bg-brand-red/5"
                    : "border-white/10 hover:border-white/20 bg-[#121212]"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-brand-red/10 text-brand-red rounded-xl">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-xs text-white uppercase tracking-wider">Progress analytics</h4>
                    <p className="font-sans text-[10px] text-white/50">View blood panel integrations and structural strength curves.</p>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${activeAppScreen === "analytics" ? "bg-brand-red" : "bg-transparent"}`} />
              </button>
            </div>
          </div>

          {/* Right Block: Dynamic smartphone frame with simulated high-contrast app screen */}
          <div className="lg:col-span-6 flex justify-center items-center relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 border-t border-r border-white/5 pointer-events-none" />

            {/* Smart Phone Container */}
            <div className="relative w-[300px] h-[600px] bg-brand-black border-[12px] border-[#2C2C2E] rounded-[48px] shadow-2xl flex flex-col overflow-hidden">
              
              {/* iPhone Notch/Dynamic Island */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-30 flex items-center justify-between px-4">
                <div className="w-2.5 h-2.5 bg-[#1C1C1E] rounded-full" />
                <div className="w-12 h-1.5 bg-[#1C1C1E] rounded-full" />
              </div>

              {/* Speaker Speaker */}
              <div className="absolute top-[2px] left-1/2 -translate-x-1/2 w-16 h-[3px] bg-black rounded-full z-30" />

              {/* Status Bar */}
              <div className="h-10 bg-brand-black flex items-end justify-between px-6 pb-1 text-[10px] font-mono text-white/80 z-20">
                <span>09:41</span>
                <div className="flex items-center space-x-1.5">
                  <span>5G</span>
                  <div className="w-5 h-2.5 border border-white/50 rounded-sm p-0.5 flex">
                    <div className="bg-white h-full w-4" />
                  </div>
                </div>
              </div>

              {/* Simulated App Screen Core */}
              <div className="flex-grow bg-brand-black p-4 flex flex-col justify-between overflow-hidden relative z-10">
                
                {/* Simulated Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center space-x-2">
                    <div className="bg-brand-red p-1 rounded">
                      <Flame className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="font-display font-black text-[11px] uppercase tracking-wider text-white">
                      IRONCORE APP
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>

                {/* DYNAMIC VIEWPORTS BASED ON ACTIVE SELECTION */}
                <div className="flex-grow flex flex-col justify-center py-4">
                  {activeAppScreen === "workout" && (
                    <div className="space-y-4">
                      {/* Active Workout Card */}
                      <div className="bg-[#1C1C1E] p-3 rounded border border-white/15 text-left">
                        <span className="font-mono text-[8px] text-brand-red uppercase font-bold">CURRENT PLAN:</span>
                        <h5 className="font-display font-bold text-xs uppercase text-white mt-0.5">HEAVY BARBELL POWER</h5>
                        
                        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/5 pt-2">
                          <div>
                            <span className="block text-[8px] text-white/50">TODAY SESSION</span>
                            <span className="block font-mono text-[10px] font-bold text-white">Bench Press 5x5</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-white/50">TARGET LOAD</span>
                            <span className="block font-mono text-[10px] font-bold text-brand-red">275 LBS (80% 1RM)</span>
                          </div>
                        </div>
                      </div>

                      {/* Rep Tracker */}
                      <div className="bg-[#1C1C1E] p-3 rounded border border-white/10 space-y-2 text-left">
                        <span className="font-mono text-[8px] text-white/50 uppercase">REP COMPLETIONS:</span>
                        <div className="flex space-x-1.5 justify-around">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <div
                              key={s}
                              className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[10px] font-bold border ${
                                s <= 4
                                  ? "bg-brand-red border-brand-red text-white"
                                  : "border-white/10 text-white/60"
                              }`}
                            >
                              {s <= 4 ? "✓" : "5"}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Coach Tip */}
                      <div className="bg-brand-red/5 border-l-2 border-brand-red p-2.5 rounded text-left">
                        <p className="font-sans text-[8px] text-white/70 leading-relaxed">
                          <strong>Coach Marcus:</strong> Keep elbows tucked in at 45° to maximize pectoral fiber activation. No bouncing!
                        </p>
                      </div>
                    </div>
                  )}

                  {activeAppScreen === "meal" && (
                    <div className="space-y-4">
                      {/* Daily Macros Targets */}
                      <div className="bg-[#1C1C1E] p-3 rounded border border-white/15 text-left">
                        <span className="font-mono text-[8px] text-brand-red uppercase font-bold">TODAY MACROS TARGET:</span>
                        <div className="grid grid-cols-3 gap-2 mt-2 text-center">
                          <div className="bg-brand-black/40 p-1.5 rounded border border-white/5">
                            <span className="block text-[8px] text-white/50">PRO</span>
                            <span className="block font-mono text-[10px] font-black text-white">185G</span>
                          </div>
                          <div className="bg-brand-black/40 p-1.5 rounded border border-white/5">
                            <span className="block text-[8px] text-white/50">CARB</span>
                            <span className="block font-mono text-[10px] font-black text-white">220G</span>
                          </div>
                          <div className="bg-brand-black/40 p-1.5 rounded border border-white/5">
                            <span className="block text-[8px] text-white/50">FAT</span>
                            <span className="block font-mono text-[10px] font-black text-white">65G</span>
                          </div>
                        </div>
                      </div>

                      {/* Active Formula */}
                      <div className="bg-[#1C1C1E] p-3 rounded border border-white/10 space-y-2 text-left">
                        <span className="font-mono text-[8px] text-white/50 uppercase">NEXT ACTIVE MEAL:</span>
                        <div className="flex justify-between items-center bg-brand-black/40 p-2 rounded border border-white/5">
                          <div>
                            <span className="block font-display text-[10px] uppercase text-white font-bold">Post-Workout Fuel</span>
                            <span className="block text-[8px] text-white/50">Bison patty + sweet potato + spinach</span>
                          </div>
                          <span className="font-mono text-[9px] text-brand-red font-bold">480 KCAL</span>
                        </div>
                      </div>

                      {/* Hydration Reminder */}
                      <div className="bg-[#1C1C1E] p-3 rounded border border-white/10 text-left flex justify-between items-center">
                        <div>
                          <span className="block text-[8px] text-white/40">HYDRATION STATUS</span>
                          <span className="block font-mono text-[10px] font-bold text-white">2.8L / 4.0L TOTAL</span>
                        </div>
                        <div className="bg-brand-red/10 px-2 py-0.5 rounded text-[8px] text-brand-red font-bold">+ DRINK 500ML</div>
                      </div>
                    </div>
                  )}

                  {activeAppScreen === "analytics" && (
                    <div className="space-y-4">
                      {/* Biomechanics Score */}
                      <div className="bg-[#1C1C1E] p-3 rounded border border-white/15 text-left text-center">
                        <span className="font-mono text-[8px] text-white/50 uppercase">BIOMECHANICAL MASTER SCORE</span>
                        <span className="block font-display text-3xl font-black text-brand-red mt-1">94.8</span>
                        <span className="block text-[8px] text-green-400 mt-0.5">Top 5% of ironcore league</span>
                      </div>

                      {/* Mini Bar charts */}
                      <div className="bg-[#1C1C1E] p-3 rounded border border-white/10 space-y-2 text-left">
                        <span className="font-mono text-[8px] text-white/50 uppercase">STRENGTH CURVE (MONTHLY):</span>
                        <div className="flex h-12 items-end justify-around pt-2">
                          {[30, 45, 60, 55, 75, 90].map((h, i) => (
                            <div key={i} className="flex flex-col items-center w-3 space-y-1">
                              <div
                                className={`w-full rounded-sm ${i === 5 ? "bg-brand-red" : "bg-white/30"}`}
                                style={{ height: `${h}%` }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between text-[7px] text-white/40 font-mono">
                          <span>JAN</span>
                          <span>FEB</span>
                          <span>MAR</span>
                          <span>APR</span>
                          <span>MAY</span>
                          <span>JUN</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tab Navigation buttons */}
                <div className="grid grid-cols-3 border-t border-white/10 pt-3 text-center">
                  <button
                    onClick={() => setActiveAppScreen("workout")}
                    className={`flex flex-col items-center justify-center space-y-0.5 ${
                      activeAppScreen === "workout" ? "text-brand-red" : "text-white/40"
                    }`}
                  >
                    <Activity className="w-4 h-4" />
                    <span className="text-[7px] font-mono">WORKOUT</span>
                  </button>

                  <button
                    onClick={() => setActiveAppScreen("meal")}
                    className={`flex flex-col items-center justify-center space-y-0.5 ${
                      activeAppScreen === "meal" ? "text-brand-red" : "text-white/40"
                    }`}
                  >
                    <Apple className="w-4 h-4" />
                    <span className="text-[7px] font-mono">DIET</span>
                  </button>

                  <button
                    onClick={() => setActiveAppScreen("analytics")}
                    className={`flex flex-col items-center justify-center space-y-0.5 ${
                      activeAppScreen === "analytics" ? "text-brand-red" : "text-white/40"
                    }`}
                  >
                    <BarChart2 className="w-4 h-4" />
                    <span className="text-[7px] font-mono">ANALYTICS</span>
                  </button>
                </div>

              </div>

              {/* iPhone Home Indicator bar */}
              <div className="h-6 bg-brand-black flex items-center justify-center pb-1">
                <div className="w-32 h-1 bg-white/30 rounded-full" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
