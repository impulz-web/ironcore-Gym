import React, { useState } from "react";
import { Quote, Trophy, TrendingDown, ArrowRight, ArrowLeft } from "lucide-react";
import { SuccessStory } from "../types";

export default function TransformationStories() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"after" | "before">("after");

  const stories: SuccessStory[] = [
    {
      id: "story-1",
      name: "Christian Harris",
      program: "Powerlifting & Barbell Strength",
      result: "Gained 18 lbs of Muscle, Cut Body Fat to 8%",
      testimonial: "IronCore completely restructured my biomechanical perspective. The coaches didn't let me ego-lift. We spent 4 weeks dialling in barbell hip hinges and raw postural bracing. The result? I added 120 lbs to my compound deadlift while staying injury-free. The companion app kept my daily macro tracking seamless. Simply world-class.",
      gender: "male",
      weightDiff: "+18 lbs muscle"
    },
    {
      id: "story-2",
      name: "Brooke Sterling",
      program: "HIIT & Weight Loss Catalyst",
      result: "Lost 32 lbs of Body Fat, Restored Cardiovascular VO2 Max",
      testimonial: "I came to IronCore feeling sluggish, with severe knee strain from sitting at a desk all day. The functional coaches designed a progressive impact schedule. We focused on non-axial metabolic intervals first, before graduating to loaded kettlebell movements. Today I'm lighter, faster, and have zero joint fatigue.",
      gender: "female",
      weightDiff: "-32 lbs fat"
    },
    {
      id: "story-3",
      name: "Daniel Cho",
      program: "CrossFit Box WOD Curriculum",
      result: "Shattered 3-Year Plateaus, Shaved 2 Mins off Mile Time",
      testimonial: "I had been hit with weightlifting plateau issues for nearly three years. The training crew here identified major muscle imbalances in my thoracic spine and immediately adjusted my athletic program. Within six months, my overhead snatch increased by 45 lbs and my movement pattern became fully fluid.",
      gender: "male",
      weightDiff: "thoracic realignment"
    }
  ];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % stories.length);
    setViewMode("after");
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + stories.length) % stories.length);
    setViewMode("after");
  };

  const activeStory = stories[activeIdx];

  // Visual placeholders matching our professional matte black/red scheme
  const beforeAfterPhotos: Record<string, { before: string; after: string }> = {
    "story-1": {
      before: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop", // gym lift
      after: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop" // muscular athlete
    },
    "story-2": {
      before: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop", // standard jogger
      after: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop" // strong female athlete
    },
    "story-3": {
      before: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=600&auto=format&fit=crop", // standard lifting
      after: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop" // ripped chest model
    }
  };

  return (
    <section id="stories" className="bg-[#0A0A0A] py-24 relative overflow-hidden border-b border-white/5">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            TRANSFORMATION STORIES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            PROVEN ATHLETE RESULTS
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
          <p className="font-sans text-white/60 mt-4 text-sm sm:text-base">
            No filters, no fake edits. Real members who dedicated themselves to the IronCore system and earned life-changing physiological transformations.
          </p>
        </div>

        {/* Story Carousels & Interactive Toggle */}
        <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Box: Interactive Photo Slider (Before vs After) */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              <span className="font-mono text-[9px] text-white/50 uppercase tracking-widest mb-3 block">
                INTERACTIVE ATHLETE VIEWER
              </span>

              {/* Photo Display Frame */}
              <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-brand-black shadow-2xl">
                <img
                  src={
                    viewMode === "after"
                      ? beforeAfterPhotos[activeStory.id].after
                      : beforeAfterPhotos[activeStory.id].before
                  }
                  alt={`${activeStory.name} ${viewMode === "after" ? "After" : "Before"} Transformation`}
                  className={`w-full h-full object-cover transition-all duration-300 ${
                    viewMode === "before" ? "grayscale contrast-125 brightness-90" : "grayscale"
                  }`}
                  referrerPolicy="no-referrer"
                />

                {/* Corner Badge */}
                <div className={`absolute top-4 left-4 font-display font-black text-xs px-3 py-1.5 rounded-lg uppercase tracking-wider text-white shadow-md ${
                  viewMode === "after" ? "bg-brand-red" : "bg-[#222]"
                }`}>
                  {viewMode === "after" ? "AFTER" : "BEFORE"}
                </div>

                {/* Stats Accent Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-black/85 backdrop-blur-sm border border-white/10 p-3 rounded-xl text-center">
                  <span className="block font-mono text-[9px] text-brand-red font-bold uppercase tracking-widest">
                    PROGRESS STAT
                  </span>
                  <span className="block font-display text-sm font-black uppercase text-white mt-0.5">
                    {activeStory.weightDiff?.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Toggle Buttons */}
              <div className="mt-6 flex space-x-2 bg-brand-black p-1 border border-white/10 rounded-xl">
                <button
                  onClick={() => setViewMode("before")}
                  className={`px-4 py-2 font-display text-[10px] uppercase tracking-widest font-black rounded-lg transition-all ${
                    viewMode === "before"
                      ? "bg-[#222] text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  BEFORE STATE
                </button>
                <button
                  onClick={() => setViewMode("after")}
                  className={`px-4 py-2 font-display text-[10px] uppercase tracking-widest font-black rounded-lg transition-all ${
                    viewMode === "after"
                      ? "bg-brand-red text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  AFTER POWER
                </button>
              </div>
            </div>

            {/* Right Box: Testimonial Data */}
            <div className="lg:col-span-7 space-y-6 text-left flex flex-col justify-center">
              <div className="bg-brand-red/10 w-12 h-12 rounded-full flex items-center justify-center text-brand-red mb-2">
                <Quote className="w-6 h-6 transform rotate-180" />
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-bold">
                  PROGRAM COMPLETE: {activeStory.program.toUpperCase()}
                </span>
                <h3 className="font-display text-3xl font-black italic uppercase text-white mt-1 tracking-tighter">
                  {activeStory.name}
                </h3>
                <p className="font-mono text-xs text-green-400 mt-1 font-bold">
                  ★ RESULT: {activeStory.result}
                </p>
              </div>

              <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed italic">
                "{activeStory.testimonial}"
              </p>

              {/* Carousel Navigations */}
              <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
                <button
                  onClick={handlePrev}
                  className="p-3 border border-white/10 rounded-lg hover:border-brand-red text-white hover:bg-brand-red transition-all"
                  aria-label="Previous story"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs text-white/50">
                  {activeIdx + 1} / {stories.length}
                </span>
                <button
                  onClick={handleNext}
                  className="p-3 border border-white/10 rounded-lg hover:border-brand-red text-white hover:bg-brand-red transition-all"
                  aria-label="Next story"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
