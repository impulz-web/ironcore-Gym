import React from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Programs from "./components/Programs";
import WhyIronCore from "./components/WhyIronCore";
import Trainers from "./components/Trainers";
import MembershipPlans from "./components/MembershipPlans";
import ClassSchedule from "./components/ClassSchedule";
import Statistics from "./components/Statistics";
import TransformationStories from "./components/TransformationStories";
import GymGallery from "./components/GymGallery";
import MobileApp from "./components/MobileApp";
import BMICalculator from "./components/BMICalculator";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-brand-red selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navigation />

      {/* Main Sections */}
      <main>
        {/* 1. Full-Screen Hero & Dashboard Cards */}
        <Hero />

        {/* 2. Trusted By Partners */}
        <TrustedBy />

        {/* 3. Training Programs & Nutrition Highlights */}
        <Programs />

        {/* 4. Why IronCore & Biomechanical Progress Rings */}
        <WhyIronCore />

        {/* 5. Meet Our Elite Trainers & Book Session dialogs */}
        <Trainers />

        {/* 6. Membership Plans, Countdown Timers, & Benefits Matrix */}
        <MembershipPlans />

        {/* 7. Class Schedule Weekly Interactive Timetable */}
        <ClassSchedule />

        {/* 8. Active Counters Statistics */}
        <Statistics />

        {/* 9. Transformation Stories with Before/After visual comparison */}
        <TransformationStories />

        {/* 10. Interactive Gym Space Gallery */}
        <GymGallery />

        {/* 11. Companion Mobile App Smartphone Simulator */}
        <MobileApp />

        {/* 12. Biomechanical BMI Calculator Index */}
        <BMICalculator />

        {/* 13. Frequently Asked Questions */}
        <FAQ />

        {/* 14. Conversion Final CTA */}
        <FinalCTA />
      </main>

      {/* 15. Extensive Footer with Newsletter & Contacts */}
      <Footer />

      {/* Floating & Sticky conversion widgets */}
      <StickyCTA />
    </div>
  );
}

