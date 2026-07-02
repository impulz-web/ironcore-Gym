import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqItems: FAQItem[] = [
    {
      id: "faq-1",
      question: "How do I activate my 3-Day Free Trial?",
      answer: "Activating your trial is instant! Click any 'Start Free Trial' button on our landing page, choose your preferred home club, and enter your details. We will email you a custom entry barcode that unlocks access to our premium facilities and group classes for three consecutive days."
    },
    {
      id: "faq-2",
      question: "Are there any hidden sign-up or enrollment fees?",
      answer: "Absolutely not. At IronCore, we maintain full transparency. When you enroll, you pay exactly the monthly price listed for your selected membership tier. Our current monthly promotion freezes the standard $150 enrollment fee to $0."
    },
    {
      id: "faq-3",
      question: "Can I freeze or suspend my membership if I go on holiday?",
      answer: "Yes! You can freeze your membership directly inside the IronCore companion application. Members are permitted to freeze their account for up to 60 total days per calendar year in blocks of minimum 14 days, with zero suspension fees."
    },
    {
      id: "faq-4",
      question: "How do I book 1-on-1 sessions with an Elite Personal Coach?",
      answer: "If you have a Standard or Premium membership, you can book coaching sessions directly via the app, or request a slot through the 'Meet Our Trainers' directory above. Elite members have a dedicated head coach assigned upon sign-up who handles all schedule arrangements."
    },
    {
      id: "faq-5",
      question: "What is your policy regarding group class cancellations?",
      answer: "To ensure all members have fair access to group sessions, we require a minimum 2-hour cancellation notice prior to class start. Bookings can be modified or cancelled on the companion app. Late cancellations or no-shows may incur a tiny reservation hold fee."
    },
    {
      id: "faq-6",
      question: "Does IronCore offer custom nutrition coaching?",
      answer: "Yes, our sports nutrition program is fully integrated with the gym. Standard members get basic nutritional guide PDFs, while Premium and Elite members receive personalized macronutrient models, blood panel indicators, and meal preparation support directly inside the app."
    },
    {
      id: "faq-7",
      question: "Is there private parking available at your locations?",
      answer: "Yes! Every IronCore Fitness club has a dedicated underground private parking lot. Parking is 100% complimentary for all members for up to 3 hours per visit. Simply scan your companion app barcode at the gate terminal."
    },
    {
      id: "faq-8",
      question: "What are the exact opening hours of the facilities?",
      answer: "Standard and Premium members enjoy full unrestricted 24/7/365 access to the facilities via digital keycard or companion app scan. Our reception desk, locker service, and IronBar nutrition fuel counters are open daily from 6:00 AM to 10:00 PM."
    }
  ];

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#0A0A0A] py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            GOT QUESTIONS?
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
        </div>

        {/* Accordions list */}
        <div className="space-y-4">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand-red/30 shadow-md"
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-black text-sm uppercase text-white tracking-wide pr-4">
                    {item.question}
                  </span>
                  <div className="text-brand-red shrink-0 bg-white/5 p-1 rounded-full border border-white/5">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                
                {/* Expandable Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-white/5" : "max-h-0"
                  }`}
                >
                  <div className="px-6 py-5 font-sans text-xs sm:text-sm text-white/70 leading-relaxed text-left bg-[#0A0A0A]/40">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
