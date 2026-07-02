import React, { useState, useEffect } from "react";
import { MessageSquare, Calendar, X, CheckCircle, Smartphone } from "lucide-react";

export default function StickyCTA() {
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [showTourModal, setShowTourModal] = useState(false);
  const [tourName, setTourName] = useState("");
  const [tourPhone, setTourPhone] = useState("");
  const [tourSubmitted, setTourSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show mobile bar only after scrolling down past the hero section
      setShowMobileBar(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tourName && tourPhone) {
      setTourSubmitted(true);
      setTimeout(() => {
        setTourSubmitted(false);
        setShowTourModal(false);
        setTourName("");
        setTourPhone("");
      }, 3000);
    }
  };

  const handleScrollToMembership = () => {
    const el = document.getElementById("membership");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Floating "Book a Tour" button (Visible on desktop + tablet, fixed to right side) */}
      <div className="fixed bottom-24 right-6 z-40 hidden sm:block">
        <button
          onClick={() => setShowTourModal(true)}
          className="flex items-center space-x-2 bg-brand-red hover:bg-brand-red/90 text-white font-display text-xs uppercase tracking-widest font-black py-3.5 px-5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <Calendar className="w-4 h-4 animate-bounce" />
          <span>Book a Tour</span>
        </button>
      </div>

      {/* Sticky Mobile CTA (Anchored to the very bottom of the screen on mobile) */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-brand-card/95 border-t border-white/10 p-3.5 flex items-center justify-between backdrop-blur-md transition-transform duration-300 ${
          showMobileBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="text-left">
          <span className="block font-mono text-[8px] text-brand-red font-black uppercase">LIMITED TIME OFFER</span>
          <span className="block font-display text-xs font-black uppercase text-white">Join For $0 Setup</span>
        </div>
        <button
          onClick={handleScrollToMembership}
          className="bg-brand-red hover:bg-brand-red/90 text-white font-display text-[10px] uppercase tracking-widest font-black py-2.5 px-5 rounded-sm active:scale-95 transition-transform"
        >
          START TRIAL NOW
        </button>
      </div>

      {/* Book a Tour Modal */}
      {showTourModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/85 backdrop-blur-sm">
          <div className="bg-brand-card border border-white/15 w-full max-w-sm rounded overflow-hidden shadow-2xl relative p-6">
            <button
              onClick={() => setShowTourModal(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {tourSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center text-green-400 mx-auto">
                  <CheckCircle className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="font-display text-xl font-black text-white uppercase">TOUR REQUESTED</h4>
                <p className="font-sans text-xs text-white/60">
                  We have queued your VIP club walkthrough. One of our concierges will text you shortly to finalize your arrival window.
                </p>
              </div>
            ) : (
              <form onSubmit={handleTourSubmit} className="space-y-5">
                <div className="text-center pb-2">
                  <span className="font-mono text-[9px] text-brand-red font-bold uppercase tracking-wider">
                    VIP LOCKER ACCESS
                  </span>
                  <h3 className="font-display text-lg font-black text-white uppercase mt-1">
                    SCHEDULE A CLUB TOUR
                  </h3>
                </div>

                <div className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="tour-name" className="block text-[9px] font-mono uppercase tracking-widest text-white/50 mb-1">
                      YOUR FULL NAME
                    </label>
                    <input
                      id="tour-name"
                      type="text"
                      required
                      value={tourName}
                      onChange={(e) => setTourName(e.target.value)}
                      className="w-full bg-brand-black border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red"
                      placeholder="e.g. John Doe"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label htmlFor="tour-phone" className="block text-[9px] font-mono uppercase tracking-widest text-white/50 mb-1">
                      PHONE NUMBER FOR CONFIRMATION
                    </label>
                    <input
                      id="tour-phone"
                      type="tel"
                      required
                      value={tourPhone}
                      onChange={(e) => setTourPhone(e.target.value)}
                      className="w-full bg-brand-black border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red"
                      placeholder="e.g. +1 (555) 0192"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-red text-white font-display text-xs uppercase tracking-widest font-black rounded-sm hover:bg-brand-red/90 transition-colors"
                  >
                    Submit Request
                  </button>
                  <p className="text-[8px] text-white/40 mt-3 text-center">
                    Tours are fully private with zero obligations. Complimentary pre-workout shake included!
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
