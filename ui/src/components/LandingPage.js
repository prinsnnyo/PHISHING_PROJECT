import React from 'react';
import { ShieldCheckIcon, SparklesIcon, BoltIcon, BeakerIcon } from '@heroicons/react/24/outline';

function LandingPage({ onProceed }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Animated Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-float-particle-1"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-indigo-400 rounded-full animate-float-particle-2"></div>
        <div className="absolute bottom-40 left-20 w-2 h-2 bg-blue-300 rounded-full animate-float-particle-3"></div>
        <div className="absolute top-60 right-40 w-2 h-2 bg-indigo-300 rounded-full animate-float-particle-4"></div>
        <div className="absolute bottom-20 right-60 w-3 h-3 bg-blue-500 rounded-full animate-float-particle-1"></div>
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-indigo-500 rounded-full animate-float-particle-2"></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-blue-400 rounded-full animate-float-particle-3"></div>
      </div>

      <div className="max-w-5xl w-full">
        {/* Hero Section */}
        <div className="text-center space-y-8 animate-fade-in">
          {/* Logo Icon */}
          <div className="flex justify-center animate-float-slow">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/30 blur-3xl rounded-full animate-pulse-glow"></div>
              <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full animate-pulse-glow-delay"></div>
              <ShieldCheckIcon className="w-32 h-32 text-blue-400 relative z-10 drop-shadow-2xl animate-icon-float" />
            </div>
          </div>

          {/* Main Title */}
          <div className="space-y-4 animate-slide-up">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg animate-gradient-shift">
              Email Security Analyzer
            </h1>
            <p className="text-xl md:text-2xl text-blue-200/90 font-light max-w-3xl mx-auto">
              Powered by advanced machine learning to detect phishing attempts and protect your inbox
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 animate-slide-up-delay">
            {/* Feature 1 */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 animate-card-float-1 group">
              <SparklesIcon className="w-12 h-12 text-blue-400 mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 animate-icon-bounce" />
              <h3 className="text-lg font-semibold text-blue-300 mb-2">AI-Powered</h3>
              <p className="text-blue-200/70 text-sm">
                Random Forest classifier trained on 500K+ emails
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20 animate-card-float-2 group">
              <BoltIcon className="w-12 h-12 text-indigo-400 mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12 animate-icon-bounce-delay" />
              <h3 className="text-lg font-semibold text-indigo-300 mb-2">Real-Time Analysis</h3>
              <p className="text-blue-200/70 text-sm">
                Instant threat detection and confidence scoring
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 animate-card-float-3 group">
              <BeakerIcon className="w-12 h-12 text-blue-400 mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 animate-icon-bounce-delay-2" />
              <h3 className="text-lg font-semibold text-blue-300 mb-2">Advanced Detection</h3>
              <p className="text-blue-200/70 text-sm">
                Multi-signal analysis for accurate threat identification
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12 animate-slide-up-delay-2">
            <button
              onClick={onProceed}
              className="group relative px-12 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xl font-semibold rounded-full shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 hover:scale-105 overflow-hidden animate-pulse-button"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-shimmer"></div>
              <span className="relative z-10 flex items-center gap-3">
                Analyze Email Now
                <svg 
                  className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-delay">
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-300 animate-count-pulse-1">74%</div>
              <div className="text-sm text-blue-200/60 mt-1 transition-colors group-hover:text-blue-200">Accuracy</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-indigo-400 transition-all duration-300 group-hover:scale-110 group-hover:text-indigo-300 animate-count-pulse-2">500K+</div>
              <div className="text-sm text-blue-200/60 mt-1 transition-colors group-hover:text-blue-200">Training Emails</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-300 animate-count-pulse-3">Real-time</div>
              <div className="text-sm text-blue-200/60 mt-1 transition-colors group-hover:text-blue-200">Detection</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
