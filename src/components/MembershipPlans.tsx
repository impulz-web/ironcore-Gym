import React, { useState, useEffect } from "react";
import { Check, Info, Flame, Sparkles, HelpCircle } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  price: number;
  billing: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export default function MembershipPlans() {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  // Countdown timer simulation for special offers
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to 15 hours
          return { hours: 15, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const plans: Plan[] = [
    {
      id: "basic",
      name: "Basic",
      price: 49,
      billing: "/ month",
      description: "Essential gym access for independent trainers.",
      features: [
        "Access to standard strength & cardio equipment",
        "Locker rooms & premium shower access",
        "Free Wi-Fi & device charging points",
        "1 Free body composition analysis",
        "Standard hours access (8:00 AM - 9:00 PM)"
      ]
    },
    {
      id: "standard",
      name: "Standard",
      price: 79,
      billing: "/ month",
      description: "Step up your game with 24/7 access and standard classes.",
      features: [
        "Unrestricted 24/7 Gym & Facilities access",
        "Access to 3 standard classes per week",
        "Locker rooms, premium showers & steam sauna",
        "Monthly body composition tracking",
        "10% discount at the IronBar Fuel station"
      ]
    },
    {
      id: "premium",
      name: "Premium",
      price: 119,
      billing: "/ month",
      description: "Our most requested tier for high performance athletes.",
      features: [
        "Unrestricted 24/7 Gym & Facilities access",
        "Unlimited group classes (HIIT, Yoga, CrossFit, etc.)",
        "Full sauna, steam rooms & cryo-recovery tub access",
        "2 Personal coaching sessions per month",
        "IronCore custom tracker app premium access",
        "20% discount at the IronBar Fuel station & apparel store",
        "3 Guest passes per month"
      ],
      isPopular: true
    },
    {
      id: "elite",
      name: "Elite",
      price: 199,
      billing: "/ month",
      description: "Ultimate luxury fitness experience with complete coaching.",
      features: [
        "All Premium features included",
        "Unlimited personal coaching (1-on-1, weekly sessions)",
        "Custom biomechanical & functional nutrition planning",
        "Dedicated VIP locker room & premium laundry service",
        "Unlimited guest entry (one guest per visit)",
        "Complimentary signature pre/post workouts from IronBar",
        "Priority booking for all premium masterclasses"
      ]
    }
  ];

  const comparisonFeatures = [
    { name: "24/7 Facility Access", basic: "No (8am-9pm)", standard: "Yes", premium: "Yes", elite: "Yes" },
    { name: "Group Fitness Classes", basic: "No", standard: "3 Classes/week", premium: "Unlimited", elite: "Unlimited" },
    { name: "Steam Room & Recovery Spa", basic: "No", standard: "Basic", premium: "Premium", elite: "VIP Priority" },
    { name: "1-on-1 Personal Coaching", basic: "No", standard: "No", premium: "2 Sessions/month", elite: "Weekly (Unlimited)" },
    { name: "Nutrition & Meal Planning", basic: "No", standard: "No", premium: "Basic Guide", elite: "Custom Tailored" },
    { name: "Guest Passes", basic: "No", standard: "No", premium: "3 Passes/month", elite: "Unlimited (1/visit)" },
    { name: "IronBar Shake Station", basic: "Full Price", standard: "10% off", premium: "20% off", elite: "Complimentary" },
    { name: "Laundry & Towel Service", basic: "No", standard: "No", premium: "Towels only", elite: "Full VIP Service" },
  ];

  return (
    <section id="membership" className="bg-[#0A0A0A] py-24 relative overflow-hidden">
      {/* Red accent radial blur */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-red/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Special Offer Alert Banner with Countdown */}
        <div className="mb-16 bg-[#1A0B0B] border border-brand-red/30 rounded-2xl px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3 text-left">
            <div className="bg-brand-red/20 p-2.5 rounded-full text-brand-red animate-pulse">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-black text-sm uppercase tracking-wider text-white">
                OFFER OF THE MONTH: $0 ENROLLMENT FEE!
              </p>
              <p className="font-sans text-xs text-white/60">
                Join any standard, premium, or elite membership today and save $150 on setup fees.
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="font-mono text-xs uppercase tracking-widest text-white/50">ENDS IN:</span>
            <div className="flex space-x-2">
              <div className="bg-brand-black border border-white/10 px-3 py-1.5 rounded-xl text-center min-w-[50px]">
                <span className="block font-mono text-base font-bold text-brand-red">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="block text-[8px] uppercase tracking-widest text-white/40">HRS</span>
              </div>
              <div className="bg-brand-black border border-white/10 px-3 py-1.5 rounded-xl text-center min-w-[50px]">
                <span className="block font-mono text-base font-bold text-white">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="block text-[8px] uppercase tracking-widest text-white/40">MIN</span>
              </div>
              <div className="bg-brand-black border border-white/10 px-3 py-1.5 rounded-xl text-center min-w-[50px]">
                <span className="block font-mono text-base font-bold text-white">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="block text-[8px] uppercase tracking-widest text-white/40">SEC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            MEMBERSHIP PLANS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            INVEST IN YOUR POWER
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
          <p className="font-sans text-white/60 mt-4 text-sm sm:text-base">
            Simple, transparent plans designed for continuous elevation. Select the tier that matches your goals and enter a world-class training collective.
          </p>
        </div>

        {/* Membership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-[#121212] border rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-300 hover:scale-[1.03] ${
                plan.isPopular
                  ? "border-brand-red shadow-xl shadow-brand-red/10 bg-[#1a1a1a]"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 left-0 bg-brand-red text-center py-1.5 flex items-center justify-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-white animate-spin" />
                  <span className="font-display text-[10px] font-black uppercase tracking-widest text-white">
                    RECOMMENDED PLAN
                  </span>
                </div>
              )}

              <div className={`p-6 ${plan.isPopular ? "pt-12" : "pt-8"}`}>
                <span className="font-mono text-xs uppercase tracking-widest text-white/55">
                  {plan.name} MEMBERSHIP
                </span>
                <div className="flex items-baseline mt-2">
                  <span className="font-display text-5xl font-black italic text-white">${plan.price}</span>
                  <span className="font-mono text-xs text-white/50 ml-1">{plan.billing}</span>
                </div>
                <p className="font-sans text-xs text-white/60 mt-2 min-h-[36px]">{plan.description}</p>
                <div className="h-px bg-white/10 my-6" />

                {/* Features list */}
                <ul className="space-y-3.5">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2.5">
                      <div className="p-0.5 rounded-full bg-brand-red/10 text-brand-red shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-sans text-xs text-white/80 leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0 mt-auto">
                <button
                  className={`w-full py-3 font-display text-xs uppercase tracking-widest font-black transition-all duration-300 rounded-lg ${
                    plan.isPopular
                      ? "bg-brand-red text-white hover:bg-brand-red/90 shadow-md shadow-brand-red/25"
                      : "bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  Join {plan.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Feature: Membership Comparison Table */}
        <div className="mt-16">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="font-display text-2xl font-black italic uppercase tracking-tighter text-white">
              DETAILED BENEFIT COMPARISON
            </h3>
            <p className="font-sans text-xs text-white/50 mt-1">
              Compare features side-by-side to find your ideal tier.
            </p>
          </div>

          <div className="overflow-x-auto border border-white/10 rounded-2xl bg-[#121212]/40 backdrop-blur-sm no-scrollbar">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10 bg-brand-black/80 font-mono text-xs uppercase tracking-widest text-white/60">
                  <th className="p-4 sm:p-5 font-bold">BENEFIT HIGHLIGHTS</th>
                  <th className="p-4 sm:p-5 text-center">BASIC</th>
                  <th className="p-4 sm:p-5 text-center">STANDARD</th>
                  <th className="p-4 sm:p-5 text-center text-brand-red">PREMIUM</th>
                  <th className="p-4 sm:p-5 text-center">ELITE</th>
                </tr>
              </thead>
              <tbody className="font-sans text-xs">
                {comparisonFeatures.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-white/5 hover:bg-white/2 transition-colors"
                  >
                    <td className="p-4 sm:p-5 font-medium text-white/80">{item.name}</td>
                    <td className="p-4 sm:p-5 text-center text-white/60">{item.basic}</td>
                    <td className="p-4 sm:p-5 text-center text-white/60">{item.standard}</td>
                    <td className="p-4 sm:p-5 text-center font-bold text-brand-red bg-brand-red/5">
                      {item.premium}
                    </td>
                    <td className="p-4 sm:p-5 text-center text-white/80 font-medium">{item.elite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
