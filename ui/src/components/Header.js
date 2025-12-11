import React from 'react';
import { ShieldCheckIcon, SparklesIcon } from '@heroicons/react/24/solid';

const Header = () => {
  return (
    <header className="bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 blur-lg opacity-75 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-2xl shadow-2xl transform hover:scale-110 transition-transform duration-300">
                <ShieldCheckIcon className="h-9 w-9 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight flex items-center">
                Phishing Detector
                <SparklesIcon className="h-6 w-6 ml-2 text-yellow-300 animate-pulse" />
              </h1>
              <p className="text-sm text-white/90 font-medium mt-1">AI-Powered Email Security Analysis</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="bg-gradient-to-r from-green-400 to-emerald-500 px-5 py-3 rounded-xl shadow-lg">
              <span className="text-white text-sm font-bold flex items-center">
                <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                Model Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
