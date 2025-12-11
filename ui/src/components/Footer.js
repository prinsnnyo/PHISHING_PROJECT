import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-16 bg-white/10 backdrop-blur-xl border-t border-white/20">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-white/90 text-sm font-medium mb-4 md:mb-0">
            <p>🤖 Powered by Machine Learning | Random Forest Classifier</p>
            <p className="text-white/70 text-xs mt-1">Trained on 500,000+ real phishing and legitimate emails</p>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-white/80 hover:text-white text-sm font-semibold transition-colors duration-300">
              About
            </a>
            <a href="#" className="text-white/80 hover:text-white text-sm font-semibold transition-colors duration-300">
              Privacy
            </a>
            <a href="#" className="text-white/80 hover:text-white text-sm font-semibold transition-colors duration-300">
              GitHub
            </a>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-white/20 text-center text-white/70 text-xs">
          <p>© 2025 Phishing Detector. Built with React, Flask & scikit-learn.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
