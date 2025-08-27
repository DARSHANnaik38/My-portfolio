import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import AchievementsSection from "./components/AchievementsSection";
import Tech from "./components/Tech";
import Works from "./components/Works";
import ContactSection from "./components/ContactSection";
import { StarsCanvas } from "./components/canvas";

const Home = () => {
  return (
    <div className="relative z-0 bg-[#050816]">
      <div className="bg-hero-pattern bg-no-repeat bg-cover bg-center">
        <Navbar />
        <Hero />
      </div>
  <AboutSection />
  <AchievementsSection />
      <Tech />
      <Works />
      <div className="relative z-0">
    <ContactSection />
        <StarsCanvas />
      </div>
    </div>
  );
};

export default Home;
