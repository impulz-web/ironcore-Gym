import React, { useState } from "react";
import { HelpCircle, Calculator, ChevronRight, Activity, Flame } from "lucide-react";

export default function BMICalculator() {
  const [height, setHeight] = useState<number>(180);
  const [weight, setWeight] = useState<number>(75);
  const [age, setAge] = useState<number>(25);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [bmiResult, setBmiResult] = useState<{
    score: number;
    category: string;
    advice: string;
    colorClass: string;
  } | null>(null);

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (height > 0 && weight > 0) {
      // BMI Formula = weight(kg) / height(m)^2
      const heightInMeters = height / 100;
      const score = weight / (heightInMeters * heightInMeters);
      const roundedScore = Math.round(score * 10) / 10;

      let category = "";
      let advice = "";
      let colorClass = "";

      if (roundedScore < 18.5) {
        category = "UNDERWEIGHT";
        advice = "A higher caloric density intake and focus on progressive heavy compound lifts is highly recommended to stimulate healthy tissue synthesis.";
        colorClass = "text-amber-500 border-amber-500 bg-amber-500/5";
      } else if (roundedScore >= 18.5 && roundedScore < 25) {
        category = "OPTIMAL WEIGHT";
        advice = "Superb alignment. You have an optimal starting ratio. Focus on athletic-grade strength training and high-density metabolic training to sculpt definition.";
        colorClass = "text-green-400 border-green-500/20 bg-green-500/5";
      } else if (roundedScore >= 25 && roundedScore < 30) {
        category = "OVERWEIGHT STATE";
        advice = "We recommend an energetic combination of high-density intervals (HIIT), target caloric deficit planning, and progressive strength sessions to elevate lean mass ratios.";
        colorClass = "text-brand-red border-brand-red/30 bg-brand-red/5";
      } else {
        category = "OBESE CATEGORY";
        advice = "Unrestricted functional cardio conditioning, strict macronutrient portion control, and light mechanical loads are advised to systematically lower adipose deposits safely.";
        colorClass = "text-red-600 border-red-600/30 bg-red-600/5";
      }

      setBmiResult({
        score: roundedScore,
        category,
        advice,
        colorClass
      });
    }
  };

  return (
    <section id="bmi" className="bg-brand-black py-24 relative">
      <div className="absolute top-10 right-10 w-48 h-48 border-t border-r border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            BIOMECHANICAL ANALYZER
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            BMI ACCURACY TRACKER
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
          <p className="font-sans text-white/60 mt-4 text-sm sm:text-base">
            Input your metrics below to evaluate your Body Mass Ratio instantly. Our backend algorithms will map out tailored workout recommendations.
          </p>
        </div>

        {/* Calculator layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Calculator Input Form */}
          <div className="lg:col-span-6 bg-[#121212] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center space-x-3 pb-4 border-b border-white/5 mb-6">
              <Calculator className="w-5 h-5 text-brand-red" />
              <h3 className="font-display font-black text-sm uppercase tracking-wider text-white">
                METRIC INDEX ENTRY
              </h3>
            </div>

            <form onSubmit={calculateBMI} className="space-y-6">
              {/* Gender selector */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">
                  SELECT GENDER
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setGender("male")}
                    className={`py-3 rounded-lg border text-xs font-display font-black uppercase tracking-wider transition-all ${
                      gender === "male"
                        ? "bg-brand-red border-brand-red text-white"
                        : "bg-brand-black border-white/10 text-white/60 hover:border-white/20"
                    }`}
                  >
                    MALE ATHLETE
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("female")}
                    className={`py-3 rounded-lg border text-xs font-display font-black uppercase tracking-wider transition-all ${
                      gender === "female"
                        ? "bg-brand-red border-brand-red text-white"
                        : "bg-brand-black border-white/10 text-white/60 hover:border-white/20"
                    }`}
                  >
                    FEMALE ATHLETE
                  </button>
                </div>
              </div>

              {/* Height Slider */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-baseline">
                  <label htmlFor="bmi-height" className="block text-[10px] font-mono uppercase tracking-widest text-white/50">
                    HEIGHT
                  </label>
                  <span className="font-mono text-sm text-brand-red font-black">{height} CM</span>
                </div>
                <input
                  id="bmi-height"
                  type="range"
                  min="120"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-brand-red bg-brand-black h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Weight Slider */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-baseline">
                  <label htmlFor="bmi-weight" className="block text-[10px] font-mono uppercase tracking-widest text-white/50">
                    WEIGHT
                  </label>
                  <span className="font-mono text-sm text-brand-red font-black">{weight} KG</span>
                </div>
                <input
                  id="bmi-weight"
                  type="range"
                  min="40"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-brand-red bg-brand-black h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Age Entry */}
              <div>
                <label htmlFor="bmi-age" className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-1.5">
                  AGE (YEARS)
                </label>
                <input
                  id="bmi-age"
                  type="number"
                  min="14"
                  max="90"
                  required
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-red"
                  placeholder="e.g. 25"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-brand-red hover:bg-brand-red/90 text-white font-display text-xs uppercase tracking-widest font-black rounded-lg transition-all duration-300 flex items-center justify-center space-x-1"
              >
                <span>Calculate My Index</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Results Card Block */}
          <div className="lg:col-span-6">
            {bmiResult ? (
              <div className={`p-8 border rounded-2xl h-full flex flex-col justify-between shadow-xl ${bmiResult.colorClass}`}>
                <div className="space-y-6 text-left">
                  <span className="font-mono text-[9px] text-white/50 uppercase tracking-widest block">
                    BIOLOGICAL INDEX OUTCOME
                  </span>

                  <div>
                    <h4 className="font-display font-black text-xs text-white/60 uppercase">YOUR BODY MASS INDEX (BMI)</h4>
                    <span className="font-display text-5xl sm:text-6xl font-black italic text-white block mt-2">
                      {bmiResult.score}
                    </span>
                    <span className="inline-block mt-3 font-mono text-xs font-bold uppercase tracking-wider text-white bg-white/10 px-3 py-1 rounded-lg">
                      STATUS: {bmiResult.category}
                    </span>
                  </div>

                  <div className="h-px bg-white/10 w-full" />

                  <div className="space-y-2">
                    <span className="font-mono text-[9px] text-white/50 uppercase">CLINICAL ADVICE & WORKOUT MAPPING:</span>
                    <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
                      {bmiResult.advice}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 text-left">
                  <span className="block text-[10px] text-white/40 font-mono mb-2">RECOMMENDED FOCUS PROGRAM:</span>
                  <div className="flex justify-between items-center bg-brand-black/40 border border-white/5 p-3 rounded-xl">
                    <div>
                      <span className="block font-display text-xs font-bold uppercase text-white">
                        {bmiResult.score >= 25 ? "Metabolic Cond (HIIT)" : "Heavy Compound Strength"}
                      </span>
                      <span className="block text-[9px] text-white/40">Includes personal coaching blueprint</span>
                    </div>
                    <button
                      onClick={() => {
                        const el = document.getElementById("programs");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="p-2 px-3 bg-brand-red text-white text-xs font-mono font-bold rounded-lg hover:bg-brand-red/90 transition-colors"
                    >
                      EXPLORE
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 border border-dashed border-white/10 rounded-2xl h-full flex flex-col items-center justify-center text-center py-20 bg-[#121212] shadow-xl">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-white/30 mb-4">
                  <Activity className="w-8 h-8" />
                </div>
                <h4 className="font-display font-black text-sm uppercase text-white/70">AWAITING SYSTEM METRICS</h4>
                <p className="font-sans text-xs text-white/50 mt-2 max-w-xs mx-auto leading-relaxed">
                  Enter your gender, height, and weight values on the left form, then click calculate to reveal biological statistics and program suggestions.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
