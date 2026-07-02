import React, { useState } from "react";
import { Check, Calendar, Clock, MapPin, Sparkles, Filter, Award } from "lucide-react";
import { ClassScheduleItem } from "../types";

export default function ClassSchedule() {
  const [selectedDay, setSelectedDay] = useState<string>("Monday");
  const [registeredClass, setRegisteredClass] = useState<string | null>(null);

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  // Mock schedule data for different days
  const scheduleData: Record<string, ClassScheduleItem[]> = {
    Monday: [
      { id: "mon-1", name: "Morning HIIT Blast", trainer: "Sarah Jenkins", time: "06:30 AM - 07:15 AM", duration: "45 mins", level: "Intermediate" },
      { id: "mon-2", name: "Heavy Barbell Strength", trainer: "Marcus Vance", time: "08:00 AM - 09:00 AM", duration: "60 mins", level: "Advanced" },
      { id: "mon-3", name: "Mobility Flow & Alignment", trainer: "Elena Rostova", time: "10:30 AM - 11:30 AM", duration: "60 mins", level: "Beginner" },
      { id: "mon-4", name: "HIIT Conditioning Circuits", trainer: "Sarah Jenkins", time: "04:30 PM - 05:15 PM", duration: "45 mins", level: "Intermediate" },
      { id: "mon-5", name: "Championship Boxing", trainer: "David Sterling", time: "06:00 PM - 07:00 PM", duration: "60 mins", level: "Advanced" },
      { id: "mon-6", name: "CrossFit Box WOD", trainer: "David Sterling", time: "07:30 PM - 08:30 PM", duration: "60 mins", level: "Advanced" }
    ],
    Tuesday: [
      { id: "tue-1", name: "Cardio Spin Revolution", trainer: "Sarah Jenkins", time: "07:00 AM - 07:45 AM", duration: "45 mins", level: "Beginner" },
      { id: "tue-2", name: "Functional Core Mechanics", trainer: "Elena Rostova", time: "09:30 AM - 10:20 AM", duration: "50 mins", level: "Beginner" },
      { id: "tue-3", name: "Hypertrophy Power Cycle", trainer: "Marcus Vance", time: "11:00 AM - 12:00 PM", duration: "60 mins", level: "Intermediate" },
      { id: "tue-4", name: "Power Boxing & Drills", trainer: "David Sterling", time: "05:00 PM - 06:00 PM", duration: "60 mins", level: "Advanced" },
      { id: "tue-5", name: "Athletic Conditioning (HIIT)", trainer: "Sarah Jenkins", time: "06:30 PM - 07:15 PM", duration: "45 mins", level: "Intermediate" },
      { id: "tue-6", name: "Mobility Flow & Alignment", trainer: "Elena Rostova", time: "07:45 PM - 08:45 PM", duration: "60 mins", level: "Beginner" }
    ],
    Wednesday: [
      { id: "wed-1", name: "Morning HIIT Blast", trainer: "Sarah Jenkins", time: "06:30 AM - 07:15 AM", duration: "45 mins", level: "Intermediate" },
      { id: "wed-2", name: "Heavy Barbell Strength", trainer: "Marcus Vance", time: "08:00 AM - 09:00 AM", duration: "60 mins", level: "Advanced" },
      { id: "wed-3", name: "Mobility Flow & Alignment", trainer: "Elena Rostova", time: "10:30 AM - 11:30 AM", duration: "60 mins", level: "Beginner" },
      { id: "wed-4", name: "HIIT Conditioning Circuits", trainer: "Sarah Jenkins", time: "04:30 PM - 05:15 PM", duration: "45 mins", level: "Intermediate" },
      { id: "wed-5", name: "Championship Boxing", trainer: "David Sterling", time: "06:00 PM - 07:00 PM", duration: "60 mins", level: "Advanced" },
      { id: "wed-6", name: "CrossFit Box WOD", trainer: "David Sterling", time: "07:30 PM - 08:30 PM", duration: "60 mins", level: "Advanced" }
    ],
    Thursday: [
      { id: "thu-1", name: "Cardio Spin Revolution", trainer: "Sarah Jenkins", time: "07:00 AM - 07:45 AM", duration: "45 mins", level: "Beginner" },
      { id: "thu-2", name: "Functional Core Mechanics", trainer: "Elena Rostova", time: "09:30 AM - 10:20 AM", duration: "50 mins", level: "Beginner" },
      { id: "thu-3", name: "Hypertrophy Power Cycle", trainer: "Marcus Vance", time: "11:00 AM - 12:00 PM", duration: "60 mins", level: "Intermediate" },
      { id: "thu-4", name: "Power Boxing & Drills", trainer: "David Sterling", time: "05:00 PM - 06:00 PM", duration: "60 mins", level: "Advanced" },
      { id: "thu-5", name: "Athletic Conditioning (HIIT)", trainer: "Sarah Jenkins", time: "06:30 PM - 07:15 PM", duration: "45 mins", level: "Intermediate" },
      { id: "thu-6", name: "Mobility Flow & Alignment", trainer: "Elena Rostova", time: "07:45 PM - 08:45 PM", duration: "60 mins", level: "Beginner" }
    ],
    Friday: [
      { id: "fri-1", name: "Morning HIIT Blast", trainer: "Sarah Jenkins", time: "06:30 AM - 07:15 AM", duration: "45 mins", level: "Intermediate" },
      { id: "fri-2", name: "Heavy Barbell Strength", trainer: "Marcus Vance", time: "08:00 AM - 09:00 AM", duration: "60 mins", level: "Advanced" },
      { id: "fri-3", name: "Mobility Flow & Alignment", trainer: "Elena Rostova", time: "10:30 AM - 11:30 AM", duration: "60 mins", level: "Beginner" },
      { id: "fri-4", name: "HIIT Conditioning Circuits", trainer: "Sarah Jenkins", time: "04:30 PM - 05:15 PM", duration: "45 mins", level: "Intermediate" },
      { id: "fri-5", name: "Championship Boxing", trainer: "David Sterling", time: "06:00 PM - 07:00 PM", duration: "60 mins", level: "Advanced" },
      { id: "fri-6", name: "CrossFit Box WOD", trainer: "David Sterling", time: "07:30 PM - 08:30 PM", duration: "60 mins", level: "Advanced" }
    ],
    Saturday: [
      { id: "sat-1", name: "Elite Athlete Conditioning", trainer: "David Sterling", time: "08:30 AM - 09:45 AM", duration: "75 mins", level: "Advanced" },
      { id: "sat-2", name: "Weekend Powerlifting", trainer: "Marcus Vance", time: "10:00 AM - 11:30 AM", duration: "90 mins", level: "Advanced" },
      { id: "sat-3", name: "Full-Body Strength HIIT", trainer: "Sarah Jenkins", time: "12:00 PM - 01:00 PM", duration: "60 mins", level: "Intermediate" },
      { id: "sat-4", name: "Yin Yoga & Restore", trainer: "Elena Rostova", time: "03:00 PM - 04:15 PM", duration: "75 mins", level: "Beginner" }
    ],
    Sunday: [
      { id: "sun-1", name: "Active Recovery Flow", trainer: "Elena Rostova", time: "09:00 AM - 10:15 AM", duration: "75 mins", level: "Beginner" },
      { id: "sun-2", name: "Sunday CrossFit WOD", trainer: "David Sterling", time: "11:00 AM - 12:00 PM", duration: "60 mins", level: "Advanced" },
      { id: "sun-3", name: "IronBar Community Run", trainer: "Sarah Jenkins", time: "03:30 PM - 04:30 PM", duration: "60 mins", level: "Beginner" }
    ]
  };

  const handleRegister = (className: string) => {
    setRegisteredClass(className);
    setTimeout(() => {
      setRegisteredClass(null);
    }, 4000);
  };

  return (
    <section id="schedule" className="bg-brand-black py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            CLASS SCHEDULE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            WEEKLY TIMETABLE
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
          <p className="font-sans text-white/60 mt-4 text-sm sm:text-base">
            Select a day below to explore class offerings, elite trainers, and target workloads. Lock in your session to claim your workspace.
          </p>
        </div>

        {/* Day Selector - Horizontal Scroll for Mobile */}
        <div className="flex space-x-2 md:space-x-4 overflow-x-auto pb-4 no-scrollbar justify-start md:justify-center">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-5 py-3 font-display text-xs uppercase tracking-widest font-black rounded-lg transition-all whitespace-nowrap border shrink-0 ${
                selectedDay === day
                  ? "bg-brand-red border-brand-red text-white shadow-md shadow-brand-red/10"
                  : "bg-brand-card/40 border-white/10 text-white/70 hover:text-white hover:border-white/20"
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Timetable Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scheduleData[selectedDay]?.map((item) => (
            <div
              key={item.id}
              className="bg-[#121212] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-red/40 transition-all duration-300 relative group shadow-lg hover:scale-[1.02]"
            >
              {/* Top Accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-2xl" />

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <span className="font-display text-base font-black uppercase text-white tracking-wide group-hover:text-brand-red transition-colors">
                    {item.name}
                  </span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-lg ${
                      item.level === "Advanced"
                        ? "bg-brand-red/10 text-brand-red border border-brand-red/20"
                        : item.level === "Intermediate"
                        ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                        : "bg-green-500/10 text-green-400 border border-green-500/20"
                    }`}
                  >
                    {item.level}
                  </span>
                </div>

                <div className="space-y-2 text-xs font-sans text-white/60">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-white/40" />
                    <span>{item.time} ({item.duration})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-white/40" />
                    <span>Coach: <strong className="text-white">{item.trainer}</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-white/40" />
                    <span>Location: Main Studio Arena</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <button
                  onClick={() => handleRegister(item.name)}
                  className="w-full py-2.5 bg-brand-black border border-white/10 hover:bg-brand-red hover:border-brand-red text-white text-xs font-display font-black uppercase tracking-widest transition-all duration-300 rounded-lg"
                >
                  Book Seat
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Registered Success Alert Banner */}
        {registeredClass && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#121212] border border-green-500/30 text-white p-4 rounded-2xl shadow-2xl flex items-center space-x-3 max-w-sm animate-fade-in animate-bounce">
            <div className="bg-green-500/20 p-1.5 rounded-full text-green-400">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">BOOKING CONFIRMED</p>
              <p className="text-[10px] text-white/60">Seat locked for {registeredClass}. Show up 10m early!</p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
