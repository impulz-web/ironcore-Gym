import React, { useState } from "react";
import { Camera, X, Play, ShieldCheck, Flame, ArrowRight } from "lucide-react";

interface GalleryImage {
  id: string;
  title: string;
  category: string;
  url: string;
}

export default function GymGallery() {
  const [activeImg, setActiveImg] = useState<GalleryImage | null>(null);

  const images: GalleryImage[] = [
    {
      id: "gal-1",
      title: "Main Lifting Stage",
      category: "Free Weights Area",
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-2",
      title: "Power Barbell Racks",
      category: "Heavy Barbells Area",
      url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-3",
      title: "Group Fitness Arena",
      category: "HIIT & Cardio Stage",
      url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-4",
      title: "Bespoke Cryo-Recovery Spa",
      category: "Recovery Zone",
      url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-5",
      title: "Advanced Bio-Pneumatic Machines",
      category: "Strength Machines",
      url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal-6",
      title: "Registered Sports Nutrition Bar",
      category: "IronBar Fuel Station",
      url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section id="gallery" className="bg-brand-black py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">
            IRONCORE SPACE GALLERY
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black italic uppercase text-white mt-2 tracking-tighter">
            THE PERFORMANCE ARENA
          </h2>
          <div className="h-1.5 w-24 bg-brand-red mx-auto mt-4" />
          <p className="font-sans text-white/60 mt-4 text-sm sm:text-base">
            Take a digital tour of our high-contrast, state-of-the-art training spaces. Every square foot is engineered to encourage absolute focus, power output, and physical regeneration.
          </p>
        </div>

        {/* Bento Grid Gallery layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              onClick={() => setActiveImg(img)}
              className="group cursor-pointer relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-brand-dark transition-all duration-300 hover:border-brand-red/60 hover:scale-[1.02] shadow-lg"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase tracking-widest">
                  {img.category}
                </span>
                <h4 className="font-display text-base font-black italic uppercase text-white mt-1">
                  {img.title}
                </h4>
                <div className="flex items-center space-x-1 mt-3 font-mono text-[9px] text-white/50">
                  <span>EXPAND PREVIEW</span>
                  <ArrowRight className="w-3 h-3 text-brand-red" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="max-w-4xl w-full bg-brand-dark border border-white/20 rounded-2xl overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setActiveImg(null)}
              className="absolute top-4 right-4 bg-brand-black/80 border border-white/10 text-white hover:bg-brand-red p-2 rounded-full z-25 transition-all"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video relative w-full bg-black">
              <img
                src={activeImg.url}
                alt={activeImg.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 bg-brand-card text-left">
              <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest">
                {activeImg.category}
              </span>
              <h4 className="font-display text-2xl font-black italic uppercase text-white mt-1">
                {activeImg.title}
              </h4>
              <p className="font-sans text-xs text-white/60 mt-2 leading-relaxed">
                Equipped with integrated digital velocity tracking, anti-vibration rubber tiling, and oxygenated ventilation lines operating at peak efficiency.
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
