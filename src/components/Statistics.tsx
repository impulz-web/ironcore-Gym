import React, { useState, useEffect } from "react";
import { Users, Calendar, Award, Heart } from "lucide-react";

export default function Statistics() {
  const [stats, setStats] = useState({
    members: 11000,
    classes: 100,
    trainers: 10,
    retention: 75,
  });

  // Animated counters simulation on mount
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const intervalTime = 30; // 30ms intervals
    const steps = duration / intervalTime;

    const targetMembers = 12000;
    const targetClasses = 250;
    const targetTrainers = 40;
    const targetRetention = 96;

    const incrementMembers = (targetMembers - 11000) / steps;
    const incrementClasses = (targetClasses - 100) / steps;
    const incrementTrainers = (targetTrainers - 10) / steps;
    const incrementRetention = (targetRetention - 75) / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setStats({
          members: targetMembers,
          classes: targetClasses,
          trainers: targetTrainers,
          retention: targetRetention,
        });
        clearInterval(timer);
      } else {
        setStats({
          members: Math.floor(11000 + incrementMembers * currentStep),
          classes: Math.floor(100 + incrementClasses * currentStep),
          trainers: Math.floor(10 + incrementTrainers * currentStep),
          retention: Math.floor(75 + incrementRetention * currentStep),
        });
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const statsItems = [
    {
      id: "members",
      label: "MEMBERS SERVED",
      value: stats.members.toLocaleString() + "+",
      icon: Users,
      color: "text-brand-red",
      desc: "Athletes actively training in our premium global facilities."
    },
    {
      id: "classes",
      label: "WEEKLY CLASSES",
      value: stats.classes.toString(),
      icon: Calendar,
      color: "text-white",
      desc: "Engineered workouts curated to dismantle fitness plateaus."
    },
    {
      id: "trainers",
      label: "CERTIFIED COACHES",
      value: stats.trainers.toString(),
      icon: Award,
      color: "text-white",
      desc: "Accredited specialists holding master degrees and CSCS badges."
    },
    {
      id: "retention",
      label: "MEMBER RETENTION",
      value: stats.retention.toString() + "%",
      icon: Heart,
      color: "text-brand-red",
      desc: "Our community stays committed because our system produces results."
    }
  ];

  return (
    <section className="bg-[#0A0A0A] py-20 relative overflow-hidden border-y border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-brand-red/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-[#121212] border border-white/10 p-6 rounded-2xl text-center hover:border-brand-red/30 transition-all duration-300 group shadow-lg"
              >
                <div className="mx-auto w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-red mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                
                <span className="block font-display text-4xl sm:text-5xl font-black italic tracking-tighter text-white">
                  {item.value}
                </span>
                
                <span className="block font-mono text-[10px] tracking-widest text-brand-red font-black uppercase mt-2">
                  {item.label}
                </span>

                <p className="font-sans text-xs text-white/50 mt-3 leading-relaxed max-w-[200px] mx-auto">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
