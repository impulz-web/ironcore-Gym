import React, { useState } from "react";
import { Instagram, Twitter, Linkedin, Check, X, ShieldAlert, Award, Calendar } from "lucide-react";
import { Trainer } from "../types";

export default function Trainers() {
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [isBooked, setIsBooked] = useState(false);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("2026-07-03");
  const [bookingTime, setBookingTime] = useState("09:00");

  const trainers: Trainer[] = [
    {
      id: "marcus",
      name: "Marcus Vance",
      specialty: "Powerlifting & Hypertrophy",
      certifications: ["CSCS", "USAW Level 2", "B.S. Kinesiology"],
      yearsExperience: 12,
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop",
      socials: { instagram: "#", twitter: "#", linkedin: "#" }
    },
    {
      id: "sarah",
      name: "Sarah Jenkins",
      specialty: "HIIT & Olympic Lifting",
      certifications: ["NASM-PES", "CrossFit L3", "FMS Level 1"],
      yearsExperience: 8,
      image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop",
      socials: { instagram: "#", linkedin: "#" }
    },
    {
      id: "david",
      name: "David Sterling",
      specialty: "CrossFit & Athletic Prep",
      certifications: ["B.S. Sports Science", "CSCS", "RKC Kettlebell Master"],
      yearsExperience: 10,
      image: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=600&auto=format&fit=crop",
      socials: { instagram: "#", twitter: "#" }
    },
    {
      id: "elena",
      name: "Elena Rostova",
      specialty: "Mobility & Flow Alignment",
      certifications: ["RYT 500 Yoga", "NASM-CES", "Functional Range Conditioning"],
      yearsExperience: 7,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop",
      socials: { instagram: "#", linkedin: "#" }
    }
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingName && bookingEmail) {
      setIsBooked(true);
      setTimeout(() => {
        setIsBooked(false);
        setSelectedTrainer(null);
        setBookingName("");
        setBookingEmail("");
      }, 3000);
    }
  };

  return (
    <section id="trainers" className="bg-brand-black py-24 relative">
      <div className="absolute top-1/2 right-10 w-48 h-48 border-b border-r border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            METICULOUSLY ACCREDITED
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            MEET OUR ELITE COACHES
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
          <p className="font-sans text-white/60 mt-4 text-sm sm:text-base">
            No lifestyle influencers here. Every IronCore coach holds elite international credentials and has proven record-setting backgrounds in active athletic disciplines.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((coach) => (
            <div
              key={coach.id}
              className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-brand-red/50 transition-all duration-300 shadow-lg"
            >
              {/* Image Container with Hover Social Elements */}
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-dark">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />

                {/* Social icons overlay */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                  {coach.socials.instagram && (
                    <a
                      href={coach.socials.instagram}
                      className="p-2 bg-brand-black/80 border border-white/10 text-white hover:bg-brand-red hover:text-white rounded-lg transition-colors"
                      aria-label={`${coach.name} Instagram`}
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  )}
                  {coach.socials.twitter && (
                    <a
                      href={coach.socials.twitter}
                      className="p-2 bg-brand-black/80 border border-white/10 text-white hover:bg-brand-red hover:text-white rounded-lg transition-colors"
                      aria-label={`${coach.name} Twitter`}
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                  {coach.socials.linkedin && (
                    <a
                      href={coach.socials.linkedin}
                      className="p-2 bg-brand-black/80 border border-white/10 text-white hover:bg-[#EF4444] hover:text-white rounded-lg transition-colors"
                      aria-label={`${coach.name} LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Bio Details */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-display font-black text-lg uppercase text-white tracking-wide">
                    {coach.name}
                  </h3>
                  <span className="text-brand-red font-mono text-xs uppercase tracking-wider font-bold">
                    {coach.specialty}
                  </span>
                </div>

                {/* Experience & Certifications list */}
                <div className="space-y-2 text-xs text-white/70">
                  <p className="font-sans">
                    <strong className="text-white">Experience:</strong> {coach.yearsExperience} Years Elite
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {coach.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="bg-white/5 border border-white/5 px-2 py-0.5 rounded-lg text-[10px] font-mono text-white/60"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedTrainer(coach)}
                  className="w-full mt-2 py-2.5 bg-white/5 hover:bg-brand-red text-white font-display text-[10px] uppercase tracking-widest font-black transition-colors rounded-sm flex items-center justify-center space-x-1"
                >
                  <Calendar className="w-3.5 h-3.5 mr-1" />
                  <span>Book Session</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Booking Form Modal */}
      {selectedTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/80 backdrop-blur-sm">
          <div className="bg-brand-card border border-white/15 w-full max-w-md rounded-lg overflow-hidden shadow-2xl relative p-6">
            <button
              onClick={() => setSelectedTrainer(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-1"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {isBooked ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center text-green-400 mx-auto">
                  <Check className="w-8 h-8 animate-bounce" />
                </div>
                <h3 className="font-display text-2xl font-black uppercase text-white">BOOKING SECURED</h3>
                <p className="font-sans text-xs text-white/60 max-w-xs mx-auto">
                  Your workout with <strong>{selectedTrainer.name}</strong> is locked in. We have sent a workout confirmation email with entry codes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-5">
                <div className="text-center pb-2">
                  <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-wider">
                    BOOK PRIVATE DRILL
                  </span>
                  <h3 className="font-display text-xl font-black text-white uppercase mt-1">
                    TRAIN WITH {selectedTrainer.name.toUpperCase()}
                  </h3>
                </div>

                <div className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="booking-name" className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">
                      YOUR FULL NAME
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className="w-full bg-brand-black border border-white/10 rounded px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-red"
                      placeholder="e.g. John Doe"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label htmlFor="booking-email" className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">
                      YOUR EMAIL
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      className="w-full bg-brand-black border border-white/10 rounded px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-red"
                      placeholder="e.g. john@example.com"
                    />
                  </div>

                  {/* Date & Time Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-date" className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">
                        DATE
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-brand-black border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-time" className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">
                        SELECT TIME
                      </label>
                      <select
                        id="booking-time"
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-brand-black border border-white/10 rounded px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-red"
                      >
                        <option value="06:00">06:00 AM</option>
                        <option value="08:00">08:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                        <option value="18:00">06:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-red text-white font-display text-xs uppercase tracking-widest font-black rounded-sm hover:bg-brand-red/90 transition-colors"
                  >
                    Lock Session
                  </button>
                  <p className="text-[9px] text-white/40 mt-3 text-center leading-relaxed">
                    By booking, you agree to show up 10 mins prior to the workout. Free cancellations allowed up to 12 hours in advance.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
}
