import React, { useState, useEffect } from "react";
import { Menu, X, Flame, Shield, Calendar, Phone, Award, Layers } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Programs", href: "#programs" },
    { name: "Trainers", href: "#trainers" },
    { name: "Membership", href: "#membership" },
    { name: "Schedule", href: "#schedule" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 100;
      for (const link of navLinks) {
        const element = document.getElementById(link.href.slice(1));
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.slice(1));
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsOpen(false);
    }
  };

  return (
    <nav
      id="nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center space-x-2 group"
          >
            <div className="w-8 h-8 bg-brand-red rounded-sm flex items-center justify-center font-black text-xl italic text-white transition-transform duration-300 group-hover:scale-110">
              IC
            </div>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tighter uppercase text-white">
              IronCore<span className="text-brand-red">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href.slice(1))}
                className={`font-sans text-sm uppercase tracking-widest font-semibold transition-colors duration-200 hover:text-brand-red ${
                  activeSection === link.href.slice(1)
                    ? "text-brand-red"
                    : "text-white/80"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Join Now Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#membership"
              onClick={(e) => handleScrollTo(e, "membership")}
              className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-display text-sm uppercase tracking-widest font-bold text-white bg-brand-red rounded-sm transition-all duration-300 group hover:bg-brand-red/90 hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Join Now</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white/20 transition-transform duration-300" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[72px] z-40 bg-[#0A0A0A] border-t border-white/10 md:hidden transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        id="mobile-menu"
      >
        <div className="px-4 pt-8 pb-12 space-y-6 flex flex-col h-full justify-between">
          <div className="space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href.slice(1))}
                className={`block px-3 py-3 font-display text-xl uppercase tracking-wider font-bold transition-colors border-b border-white/5 ${
                  activeSection === link.href.slice(1)
                    ? "text-brand-red border-b-brand-red"
                    : "text-white/80 hover:text-brand-red"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="px-3">
            <a
              href="#membership"
              onClick={(e) => handleScrollTo(e, "membership")}
              className="w-full text-center block py-4 bg-brand-red font-display text-base uppercase tracking-widest font-black rounded-sm text-white hover:bg-brand-red/90 active:scale-95 transition-transform"
            >
              Join Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
