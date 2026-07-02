import React, { useState } from "react";
import { Flame, Instagram, Twitter, Linkedin, Check, ChevronRight, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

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
    <footer id="contact" className="bg-[#050505] border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <a href="#home" onClick={(e) => { e.preventDefault(); handleScrollTo("home"); }} className="flex items-center space-x-2 w-fit">
              <div className="bg-brand-red p-2 rounded-xl">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-black italic uppercase tracking-tighter text-white">
                IRONCORE<span className="text-brand-red">.</span>
              </span>
            </a>
            
            <p className="font-sans text-xs text-white/50 leading-relaxed max-w-sm">
              An elite, biomechanically optimized training environment engineered for raw physiological results. Zero contracts. Zero shortcuts. Just raw human power.
            </p>

            {/* Newsletter form */}
            <div className="space-y-3 max-w-sm">
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                NEWSLETTER FOR SYSTEM UPDATES
              </span>
              
              {subscribed ? (
                <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 text-xs rounded-xl flex items-center space-x-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Subscribed! Check your inbox for coaching tips.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex border border-white/10 rounded-xl overflow-hidden bg-brand-black/40">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-grow px-3 py-2 text-xs text-white placeholder-white/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-brand-red text-white hover:bg-brand-red/95 px-4 flex items-center justify-center transition-colors"
                    aria-label="Subscribe"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
              DIRECTORY
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-white/60">
              <li>
                <a href="#home" onClick={(e) => { e.preventDefault(); handleScrollTo("home"); }} className="hover:text-brand-red transition-colors">
                  Home Screen
                </a>
              </li>
              <li>
                <a href="#programs" onClick={(e) => { e.preventDefault(); handleScrollTo("programs"); }} className="hover:text-brand-red transition-colors">
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#trainers" onClick={(e) => { e.preventDefault(); handleScrollTo("trainers"); }} className="hover:text-brand-red transition-colors">
                  Meet Trainers
                </a>
              </li>
              <li>
                <a href="#membership" onClick={(e) => { e.preventDefault(); handleScrollTo("membership"); }} className="hover:text-brand-red transition-colors">
                  Membership plans
                </a>
              </li>
              <li>
                <a href="#schedule" onClick={(e) => { e.preventDefault(); handleScrollTo("schedule"); }} className="hover:text-brand-red transition-colors">
                  Class Schedule
                </a>
              </li>
            </ul>
          </div>

          {/* Careers & Legal Column */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
              RESOURCES
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-white/60">
              <li>
                <a href="#membership" onClick={(e) => { e.preventDefault(); handleScrollTo("membership"); }} className="hover:text-brand-red transition-colors">
                  Careers (Coach hiring)
                </a>
              </li>
              <li>
                <span className="hover:text-brand-red transition-colors cursor-pointer">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="hover:text-brand-red transition-colors cursor-pointer">
                  Terms of Service
                </span>
              </li>
              <li>
                <span className="hover:text-brand-red transition-colors cursor-pointer">
                  Liability Waiver
                </span>
              </li>
              <li>
                <span className="hover:text-brand-red transition-colors cursor-pointer">
                  Code of Conduct
                </span>
              </li>
            </ul>
          </div>

          {/* Direct Contacts Column */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
              CONTACT CLUB
            </h4>
            <div className="space-y-3.5 text-xs font-sans text-white/60">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                <span>72 IronCore Tower Plaza, Roppongi, Minato City, Tokyo, JP</span>
              </div>
              <div className="flex items-start space-x-2">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <span>+81 (3) 5555-0192</span>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-brand-red shrink-0" />
                <span>hq@ironcorefitness.example</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex space-x-3 pt-3">
              <a
                href="#"
                className="w-8 h-8 rounded-lg border border-white/10 hover:border-brand-red text-white hover:text-brand-red flex items-center justify-center transition-all bg-brand-black/40"
                aria-label="Instagram link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg border border-white/10 hover:border-brand-red text-white hover:text-brand-red flex items-center justify-center transition-all bg-brand-black/40"
                aria-label="Twitter link"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg border border-white/10 hover:border-brand-red text-white hover:text-brand-red flex items-center justify-center transition-all bg-brand-black/40"
                aria-label="LinkedIn link"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Lower row details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-white/40 text-center sm:text-left">
          <span>
            © 2026 IRONCORE FITNESS INC. ALL RIGHTS SECURED.
          </span>
          <div className="flex space-x-4">
            <span className="hover:underline cursor-pointer">COOKIES PREFERENCES</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">SITEMAP</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">ACCESSIBILITY PROTOCOL (WCAG 2.1)</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
