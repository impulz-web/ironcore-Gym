import React from "react";
import { Shield, Award, Zap, Heart, Target, Layers } from "lucide-react";

export default function TrustedBy() {
  const partners = [
    { name: "APEX NUTRITION", icon: Zap },
    { name: "VORTEX WEAR", icon: Target },
    { name: "KINETIC LABS", icon: Shield },
    { name: "AURA WELLNESS", icon: Heart },
    { name: "TITAN ATHLETICS", icon: Award },
    { name: "CORE CORP", icon: Layers }
  ];

  return (
    <section className="bg-brand-black/90 py-10 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <p className="text-xs font-mono uppercase tracking-widest text-white/40">
            OFFICIAL PARTNERS & CORPORATE WELLNESS CLIENTS
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 items-center justify-items-center">
          {partners.map((partner) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.name}
                className="flex items-center space-x-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
              >
                <Icon className="w-5 h-5 text-brand-red" />
                <span className="font-display font-black italic text-xs tracking-wider text-white">
                  {partner.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
