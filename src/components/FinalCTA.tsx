import React, { useState } from "react";
import { CheckCircle, Flame, Mail, ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <section className="bg-brand-black py-24 relative overflow-hidden border-t border-white/10">
      {/* Background radial gradients for intense dramatic energy */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-red blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center space-x-2 bg-brand-red/10 border border-brand-red/30 px-4 py-2 rounded-full">
          <Flame className="w-5 h-5 text-brand-red animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-widest text-white/90">
            NO CONTRACTS • NO HASSLE • ZERO ENROLLMENT
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-black italic uppercase text-white tracking-tighter leading-none">
          ARE YOU READY <br />
          <span className="text-brand-red">TO SHATTER RECORDS?</span>
        </h2>

        <p className="font-sans text-white/60 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Your 3-Day All-Access Pass is waiting. Experience world-class lifting blocks, certified coaching, and high-intensity recovery wellness. Claim your trial today.
        </p>

        {submitted ? (
          <div className="bg-[#121212] border border-green-500/30 p-6 rounded-2xl max-w-md mx-auto space-y-2 shadow-xl">
            <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-white uppercase">TRIAL CODE GENERATED</h4>
            <p className="font-sans text-xs text-white/50">
              We have sent your custom entry barcode to your inbox. Present it to the front desk at your selected club to start training!
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto bg-[#121212] border border-white/10 p-2 rounded-2xl shadow-xl"
          >
            <div className="flex items-center space-x-2 px-3 flex-grow bg-brand-black border border-white/5 rounded-xl">
              <Mail className="w-4 h-4 text-white/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email to start..."
                className="w-full bg-transparent py-3 text-xs text-white focus:outline-none placeholder-white/40"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-brand-red text-white font-display text-xs uppercase tracking-widest font-black rounded-xl hover:bg-brand-red/90 transition-all duration-300 flex items-center justify-center space-x-2 shrink-0 active:scale-95"
            >
              <span>Get Free Pass</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <p className="text-[10px] text-white/40 font-mono">
          *Available for first-time visitors only. Must be 18 years or older with valid photo ID.
        </p>

      </div>
    </section>
  );
}
