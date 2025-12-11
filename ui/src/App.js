import React, { useState } from 'react';
import PhishingDetector from './components/PhishingDetector';
import Header from './components/Header';
import Footer from './components/Footer';
import BinaryRain from './components/BinaryRain';
import LandingPage from './components/LandingPage';
import AnimatedDog from './components/AnimatedDog';
import AnimatedCat from './components/AnimatedCat';
import AnimatedPig from './components/AnimatedPig';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleProceed = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setShowLanding(false);
      setIsTransitioning(false);
    }, 500); // Fade duration
  };

  const handleBack = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setShowLanding(true);
      setIsTransitioning(false);
    }, 500); // Fade duration
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Binary Rain Background */}
      <BinaryRain />
      
      {/* Animated Pets */}
      <AnimatedDog />
      <AnimatedCat />
      <AnimatedPig />
      
      {/* Landing Page */}
      {showLanding && (
        <div className={`relative z-10 ${
          isTransitioning 
            ? 'animate-fade-out' 
            : 'animate-fade-in-page'
        }`}>
          <LandingPage onProceed={handleProceed} />
        </div>
      )}

      {/* Main App Content */}
      {!showLanding && (
        <div className={`relative z-10 ${
          isTransitioning 
            ? 'animate-fade-out' 
            : 'animate-fade-in-page'
        }`}>
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="fixed top-6 left-6 z-50 group flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-blue-200 hover:bg-white/20 hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
          >
            <svg 
              className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm font-medium">Back to Home</span>
          </button>

          <Header />
          <main className="container mx-auto px-4 py-8">
            <PhishingDetector />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
